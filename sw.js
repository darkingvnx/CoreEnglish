/* CoreEnglish Studio — Service Worker (Hybrid: Network-First + Offline fallback)
 * Khi deploy thay đổi lớn, tăng số phiên bản CACHE_NAME để dọn cache cũ.
 */
const CACHE_NAME = "core-english-v1";

// Các file cốt lõi được lưu sẵn ngay lần đầu mở app (đường dẫn tương đối theo scope ./)
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",

  // Shared design system + runtime
  "./shared/css/tokens.css",
  "./shared/css/base.css",
  "./shared/css/shell.css",
  "./shared/css/tactile-shell.css",
  "./shared/css/tactile-utils.css",
  "./shared/js/theme.js",
  "./shared/js/shell.js",
  "./shared/js/speech.js",
  "./shared/js/icons.js",
  "./shared/js/svg-guard.js",

  // EN — Từ lõi
  "./en/core-words.html",
  "./en/css/core-words.css",
  "./en/js/core-words/validator.js",
  "./en/js/core-words/app.js",
  "./en/data/core-words/prepositions-1.js",
  "./en/data/core-words/prepositions-2.js",
  "./en/data/core-words/verbs.js",
  "./en/data/core-words/sentence-frames.js",
  "./en/data/core-words/roleplay-1.js",
  "./en/data/core-words/roleplay-2.js",

  // EN — Gốc từ
  "./en/word-roots.html",
  "./en/js/word-roots/app.js",
  "./en/data/word-roots/morphemes.js",
  "./en/data/word-roots/roots.js",
  "./en/data/word-roots/syntax.js",

  // EN — 12 Thì
  "./en/tenses.html",
  "./en/css/tenses.css",
  "./en/js/tenses/app.js",
  "./en/js/tenses/extras.js",
  "./en/data/tenses/present.js",
  "./en/data/tenses/past.js",
  "./en/data/tenses/future.js",
  "./en/data/tenses/tools.js",
  "./en/data/tenses/extras.js",

  // EN — Flashcards
  "./en/flashcards.html",
  "./en/css/flashcards.css",
  "./en/css/flashcards-utils.css",
  "./en/js/flashcards/storage.js",
  "./en/js/flashcards/visualizer.js",
  "./en/js/flashcards/app.js",
  "./en/data/flashcards/meta.js",
  "./en/data/flashcards/group-life.js",
  "./en/data/flashcards/group-lifestyle.js",
  "./en/data/flashcards/group-world.js",
  "./en/data/flashcards/group-core.js",

  // ZH — HánNgữ Studio
  "./zh/index.html",
  "./zh/js/app.js",
  "./zh/data/radicals.js",
  "./zh/data/vocab.js",
  "./zh/data/grammar.js"
];

// Origin ngoài duy nhất được phép cache (font hiển thị khi offline)
const CACHEABLE_EXTERNAL_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];

/* ---------- INSTALL: pre-cache ---------- */
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS.map((url) => new Request(url, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

/* ---------- ACTIVATE: dọn cache cũ ---------- */
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

/* ---------- FETCH: Network-First ---------- */
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.protocol !== "http:" && url.protocol !== "https:") return; // bỏ qua chrome-extension://, data:, ...

  const isSameOrigin = url.origin === self.location.origin;
  const isCacheableExternal = CACHEABLE_EXTERNAL_HOSTS.includes(url.hostname);
  if (!isSameOrigin && !isCacheableExternal) return; // API/tài nguyên ngoài khác: để trình duyệt xử lý

  event.respondWith(networkFirst(request));
});

async function networkFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const response = await fetch(request);
    // Chỉ lưu response hợp lệ (ok) hoặc opaque từ Google Fonts
    if (response && (response.ok || response.type === "opaque")) {
      cache.put(request, response.clone()).catch(() => {});
    }
    return response;
  } catch (err) {
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    if (request.mode === "navigate") {
      const fallback = await cache.match("./index.html");
      if (fallback) return fallback;
    }
    throw err;
  }
}
