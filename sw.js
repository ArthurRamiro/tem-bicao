/*
  Guarda o jogo no celular para funcionar sem internet.
  Com internet, busca a versão nova por trás; ela aparece na próxima vez que abrir.
*/
const CACHE = "tem-bicao-v8";
const ARQUIVOS = ["./", "index.html", "css/estilo.css", "js/palavras.js", "js/regras.js", "js/personagens.js", "js/som.js", "js/app.js",
  "fontes/asap.woff2", "fontes/sansita.woff2", "manifest.webmanifest", "icones/icone.svg", "icones/icone-192.png", "icones/icone-512.png", "icones/apple.png",
  ...["suspense", "bicao", "para", "acertou", "errou", "casa", "tetra", "vilao", "vixe", "barraco", "pave"].map(n => `sons/${n}.mp3`)];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS.map(a => new Request(a, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("tem-bicao-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  const rede = fetch(e.request, { cache: "no-cache" }).then(async r => {
    if (r.ok) { const copia = r.clone(); await (await caches.open(CACHE)).put(e.request, copia); }
    return r;
  });
  e.waitUntil(rede.catch(() => {}));
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(g => g || rede));
});
