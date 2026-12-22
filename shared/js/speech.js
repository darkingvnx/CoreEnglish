/**
 * CoreEnglish Studio v2.0 — Unified Speech Engine (EN-GB / EN-US / ZH-CN)
 * 100% Offline Web Speech API — Xếp hạng giọng chuẩn, chờ voiceschanged, chống lỗi nuốt âm trên Chrome/Android
 */
window.CESpeech = window.SpeechHelper = (function () {
  let voices = [];
  let speakTimer = null;
  let voicesReadyPromise = null;

  const PREFERRED_VOICES = {
    "en-gb": [
      "google uk english female", "google uk english male",
      "microsoft libby", "microsoft sonia", "microsoft ryan",
      "daniel", "martha", "serena", "kate"
    ],
    "en-us": [
      "google us english", "microsoft aria", "microsoft guy", "microsoft jenny",
      "samantha", "alex", "allison", "ava"
    ],
    "zh-cn": [
      "google 普通话", "microsoft xiaoxiao", "microsoft yunxi", "microsoft xiaoyi",
      "tingting", "ting-ting", "sinji", "meijia"
    ]
  };

  function isSupported() {
    return typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  }

  function loadVoices() {
    if (!isSupported()) return [];
    try {
      const list = window.speechSynthesis.getVoices();
      if (Array.isArray(list) && list.length > 0) voices = list;
    } catch (e) {}
    return voices;
  }

  function ensureVoicesLoaded(timeoutMs) {
    if (!isSupported()) return Promise.resolve([]);
    const cur = loadVoices();
    if (cur.length > 0) return Promise.resolve(cur);
    if (voicesReadyPromise) return voicesReadyPromise;

    voicesReadyPromise = new Promise((resolve) => {
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        voicesReadyPromise = null;
        resolve(loadVoices());
      };
      try {
        if (typeof window.speechSynthesis.addEventListener === "function") {
          window.speechSynthesis.addEventListener("voiceschanged", done, { once: true });
        } else {
          window.speechSynthesis.onvoiceschanged = done;
        }
      } catch (e) {}
      setTimeout(done, typeof timeoutMs === "number" ? timeoutMs : 220);
    });
    return voicesReadyPromise;
  }

  if (isSupported()) {
    loadVoices();
    try {
      if (typeof window.speechSynthesis.addEventListener === "function") {
        window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
      } else {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
    } catch (e) {}
  }

  function normLang(lang) {
    return String(lang || "en-GB").toLowerCase().replace("_", "-");
  }

  function scoreVoice(voice, targetNorm) {
    const vLang = normLang(voice.lang);
    const vName = String(voice.name || "").toLowerCase();
    const basePrefix = targetNorm.split("-")[0];
    let score = 0;

    if (vLang === targetNorm) score += 100;
    else if (vLang.startsWith(targetNorm)) score += 85;
    else if (vLang.startsWith(basePrefix + "-") || vLang === basePrefix) score += 40;
    else return -1;

    const prefs = PREFERRED_VOICES[targetNorm] || [];
    for (let i = 0; i < prefs.length; i++) {
      if (vName.includes(prefs[i])) {
        score += 50 - i;
        break;
      }
    }
    if (voice.localService) score += 10;
    if (vName.includes("natural") || vName.includes("enhanced") || vName.includes("neural")) score += 12;
    if (voice.default && vLang.startsWith(basePrefix)) score += 4;
    return score;
  }

  function pickVoice(lang) {
    loadVoices();
    if (!voices.length) return null;
    const targetNorm = normLang(lang);
    let best = null;
    let bestScore = -1;
    for (let i = 0; i < voices.length; i++) {
      const s = scoreVoice(voices[i], targetNorm);
      if (s > bestScore) {
        bestScore = s;
        best = voices[i];
      }
    }
    return best;
  }

  function stop() {
    if (speakTimer) {
      clearTimeout(speakTimer);
      speakTimer = null;
    }
    if (!isSupported()) return;
    try {
      window.speechSynthesis.cancel();
    } catch (e) {}
  }

  function dispatch(cleanText, targetLang, rate, callbacks) {
    if (!isSupported()) {
      if (callbacks && typeof callbacks.onEnd === "function") callbacks.onEnd();
      return;
    }
    try {
      const synth = window.speechSynthesis;
      const wasActive = synth.speaking || synth.pending;
      if (wasActive) synth.cancel();
      if (synth.paused) synth.resume();

      const run = () => {
        try {
          if (synth.paused) synth.resume();
          const u = new SpeechSynthesisUtterance(cleanText);
          u.lang = targetLang;
          u.rate = typeof rate === "number" ? Math.max(0.5, Math.min(1.5, rate)) : 0.92;
          const v = pickVoice(targetLang);
          if (v) {
            u.voice = v;
            u.lang = v.lang || targetLang;
          }
          if (callbacks && typeof callbacks.onStart === "function") u.onstart = callbacks.onStart;
          if (callbacks && typeof callbacks.onEnd === "function") {
            u.onend = callbacks.onEnd;
            u.onerror = callbacks.onEnd;
          }
          synth.speak(u);
        } catch (err) {
          if (callbacks && typeof callbacks.onEnd === "function") callbacks.onEnd();
        }
      };

      if (wasActive) speakTimer = setTimeout(run, 35);
      else run();
    } catch (e) {
      if (callbacks && typeof callbacks.onEnd === "function") callbacks.onEnd();
    }
  }

  function speak(text, lang, rate, callbacks) {
    const cleanText = String(text || "").trim();
    if (!cleanText || !isSupported()) {
      if (callbacks && typeof callbacks.onEnd === "function") callbacks.onEnd();
      return false;
    }
    if (speakTimer) {
      clearTimeout(speakTimer);
      speakTimer = null;
    }
    const targetLang = lang || "en-GB";
    loadVoices();
    if (voices.length === 0) {
      ensureVoicesLoaded(220).then(() => dispatch(cleanText, targetLang, rate, callbacks));
    } else {
      dispatch(cleanText, targetLang, rate, callbacks);
    }
    return true;
  }

  return { speak, stop, isSupported, pickVoice };
})();
