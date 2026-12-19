// Remove o app de demonstração antigo deste endereço: limpa o cache e se desinstala.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k)))).then(() => self.registration.unregister()).then(() => self.clients.matchAll()).then(cs => cs.forEach(c => c.navigate("https://app.drajaquelinegaliza.com.br/")))));
