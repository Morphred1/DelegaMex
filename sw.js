// Service Worker de DelegaMex
// Coloque este archivo en la MISMA carpeta que coordinacion_de_delegaciones.html
// (o renómbrelo a index.html) para habilitar la instalación completa y el uso sin conexión.
const CACHE = "delegamex-v1";

self.addEventListener("install", (e) => {
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.open(CACHE).then((cache) =>
      cache.match(e.request).then((resp) => {
        const traer = fetch(e.request)
          .then((res) => {
            cache.put(e.request, res.clone());
            return res;
          })
          .catch(() => resp);
        return resp || traer;
      })
    )
  );
});
