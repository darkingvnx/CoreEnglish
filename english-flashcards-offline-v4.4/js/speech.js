/**
 * LexiFlip SpeechHelper (v5.0)
 * Phát âm tiếng Anh UK/US chuẩn Cambridge qua Web Speech API — 100% Offline, xử lý an toàn mọi trình duyệt
 */
window.SpeechHelper = (function () {
  let voices = [];
  let speakTimer = null;
  let voicesReadyPromise = null;

  const PREFERRED_VOICES = {
    "en-gb": [
      "google uk english female",
      "google uk english male",
      "microsoft libby",
      "microsoft sonia",
      "microsoft ryan",
      "daniel",
      "martha",
      "serena",
      "kate",
      "arthur"
    ],
    "en-us": [
      "google us english",
      "microsoft aria",
      "microsoft guy",
      "microsoft jenny",
      "samantha",
      "alex",
      "allison",
      "ava",
      "nicky"
    ]
  };

  function isSupported() {
    return typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  }

  function loadVoices() {
    if (!isSupported()) return [];
    try {
      const list = window.speechSynthesis.getVoices();
      if (Array.isArray(list) && list.length > 0) {
        voices = list;
      }
    } catch (e) {
      // Some restricted webviews may throw on getVoices()
    }
    return voices;
  }

  function ensureVoicesLoaded(timeoutMs) {
    if (!isSupported()) return Promise.resolve([]);
    const current = loadVoices();
    if (current.length > 0) return Promise.resolve(current);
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
      } catch (e) {
        // Fallback to timeout below
      }

      setTimeout(done, typeof timeoutMs === "number" ? timeoutMs : 250);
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
    } catch (e) {
      // Ignore listener attachment errors
    }
  }

  function normalizeLang(lang) {
    return String(lang || "en-GB").toLowerCase().replace("_", "-");
  }

  function scoreVoice(voice, targetNorm) {
    const vLang = normalizeLang(voice.lang);
    const vName = String(voice.name || "").toLowerCase();
    let score = 0;

    if (vLang === targetNorm) score += 100;
    else if (vLang.startsWith(targetNorm)) score += 85;
    else if (vLang.startsWith("en-")) score += 40;
    else if (vLang === "en") score += 30;
    else return -1;

    const prefs = PREFERRED_VOICES[targetNorm] || [];
    for (let i = 0; i < prefs.length; i++) {
      if (vName.includes(prefs[i])) {
        score += 50 - i;
        break;
      }
    }

    if (voice.localService) score += 10; // Reliable offline
    if (vName.includes("natural") || vName.includes("enhanced") || vName.includes("neural")) score += 12;
    if (voice.default && vLang.startsWith("en")) score += 4;
    return score;
  }

  function pickVoice(accent) {
    loadVoices();
    if (!voices.length) return null;
    const targetNorm = normalizeLang(accent || "en-GB");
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
    } catch (e) {
      // Ignore cancel errors
    }
  }

  function dispatchSpeak(cleanText, targetAccent, rate, callbacks) {
    if (!isSupported()) return;
    try {
      const synth = window.speechSynthesis;
      const wasActive = synth.speaking || synth.pending;
      if (wasActive) {
        synth.cancel();
      }
      if (synth.paused) {
        synth.resume();
      }

      const run = () => {
        try {
          if (synth.paused) synth.resume();
          const utterance = new SpeechSynthesisUtterance(cleanText);
          utterance.lang = targetAccent;
          utterance.rate = typeof rate === "number" ? Math.max(0.5, Math.min(1.5, rate)) : 0.92;
          utterance.pitch = 1.0;

          const voice = pickVoice(targetAccent);
          if (voice) {
            utterance.voice = voice;
            utterance.lang = voice.lang || targetAccent;
          }

          if (callbacks && typeof callbacks.onStart === "function") {
            utterance.onstart = callbacks.onStart;
          }
          if (callbacks && typeof callbacks.onEnd === "function") {
            utterance.onend = callbacks.onEnd;
            utterance.onerror = callbacks.onEnd;
          }

          synth.speak(utterance);
        } catch (err) {
          if (callbacks && typeof callbacks.onEnd === "function") callbacks.onEnd();
        }
      };

      // Chromium/Android fix: tiny defer after cancel() prevents silently dropped utterances
      if (wasActive) {
        speakTimer = setTimeout(run, 35);
      } else {
        run();
      }
    } catch (e) {
      if (callbacks && typeof callbacks.onEnd === "function") callbacks.onEnd();
    }
  }

  function speak(text, accent, rate, callbacks) {
    const cleanText = String(text || "").trim();
    if (!cleanText || !isSupported()) {
      return false;
    }
    if (speakTimer) {
      clearTimeout(speakTimer);
      speakTimer = null;
    }

    const targetAccent = accent === "en-US" ? "en-US" : "en-GB";
    loadVoices();

    if (voices.length === 0) {
      // Wait briefly for browser voice list to finish loading on first click
      ensureVoicesLoaded(220).then(() => {
        dispatchSpeak(cleanText, targetAccent, rate, callbacks);
      });
    } else {
      dispatchSpeak(cleanText, targetAccent, rate, callbacks);
    }

    return true;
  }

  function getVoicesStatus() {
    loadVoices();
    const uk = pickVoice("en-GB");
    const us = pickVoice("en-US");
    return {
      supported: isSupported(),
      totalVoices: voices.length,
      ukVoice: uk ? uk.name : null,
      usVoice: us ? us.name : null
    };
  }

  return { speak, stop, isSupported, getVoicesStatus };
})();
