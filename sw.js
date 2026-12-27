// 앱 파일만 캐시 (네트워크 우선). NovelAI 요청은 건드리지 않음
const CACHE = "nai-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match(e.request))
  );
});
