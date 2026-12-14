// Service worker do app MEDORA: abre sem internet e atualiza em segundo plano.
// Só guarda os arquivos do próprio app. Nenhum dado de paciente passa por aqui.
const CACHE = "medora-v5";
const BASE = ["app.html", "pacientes.html", "agenda.html", "documentos.html", "dados.js", "monograma-hd.png", "checkup.html", "anamnese.html", "monograma.png", "icone-192.png", "icone-512.png", "manifest.webmanifest"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  const fonte = u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com";
  if (u.origin !== location.origin && !fonte) return;
  // Dados de pacientes (API), sessão e configuração nunca entram no cache do aparelho.
  if (u.pathname.startsWith("/api/") || u.pathname === "/config.js" || u.pathname === "/entrar.html" || u.pathname === "/convite.html") return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const salvo = await c.match(r, { ignoreSearch: !fonte });
    const rede = fetch(r).then(res => { if (res && (res.ok || res.type === "opaque")) c.put(r, res.clone()); return res; }).catch(() => salvo);
    return salvo || rede;
  }));
});
