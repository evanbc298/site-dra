/* MEDORA · camada de dados compartilhada (Pacientes, Agenda, Documentos)
   Dois modos, as telas não mudam:
   - demonstração (GitHub Pages, arquivo local): dados FICTÍCIOS guardados só neste aparelho;
   - real (servidor no Railway, config.js diz MEDORA_MODO = "real"): tudo vem da API, depois do
     login com senha + código. Nada de paciente fica guardado no aparelho. */
"use strict";
(() => {
const CHAVE = "medora-demo-pacientes-v1";
const CHAVE_AG = "medora-demo-agenda-v1";
const CHAVE_DOC = "medora-demo-docs-v1";
const hoje = new Date();
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const mesesAtras = m => { const d = new Date(hoje); d.setMonth(d.getMonth() - m); return iso(d); };
const emDias = n => { const d = new Date(hoje); d.setDate(d.getDate() + n); return iso(d); };
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

function semente() {
  return { pacientes: [
    { id: "p1", nome: "Marina Exemplo", nasc: "1984-05-14", sexo: "F", altura: 164, tel: "47900000001", email: "marina@exemplo.invalid", consentimento: mesesAtras(13),
      visitas: [
        { id: "v1", data: mesesAtras(12), tipo: "checkup", m: { peso: 72.4, cintura: 91, pas: 128, pad: 84 }, e: { glicemia: 99, hba1c: 5.6, ldl: 148, hdl: 52, tg: 128 }, s: { phq9: 7, gad7: 8 }, idadeBio: 41.2, nota: 64, metas: [{ t: "Mais movimento", d: "150 min de caminhada por semana", st: "parc" }, { t: "Menos ultraprocessados", d: "Trocar lanches por frutas e castanhas", st: "ok" }, { t: "Sono regular", d: "Mesmo horário para dormir", st: "nao" }], nota_txt: "Primeiro check-up. Queixa de cansaço à tarde.", prev: { v_mama: "ok", v_colo: "ok", v_vacinas: "pend" } },
        { id: "v2", data: mesesAtras(6), tipo: "checkup", m: { peso: 70.9, cintura: 88, pas: 122, pad: 80 }, e: { glicemia: 96, hba1c: 5.5, ldl: 138, hdl: 55, tg: 110 }, s: { phq9: 6, gad7: 7 }, idadeBio: 37.6, nota: 70, metas: [{ t: "Força 2x por semana", d: "Incluir 2 treinos de força", st: "ok" }, { t: "Sono regular", d: "Deitar até 23h", st: "parc" }, { t: "LDL abaixo de 130", d: "Menos embutidos", st: "ok" }], nota_txt: "Melhorou energia. Mantém caminhada.", prev: { v_mama: "ok", v_colo: "ok", v_vacinas: "pend" } },
        { id: "v3", data: mesesAtras(1), tipo: "checkup", m: { peso: 68.7, cintura: 84, pas: 118, pad: 76 }, e: { glicemia: 92, hba1c: 5.4, ldl: 132, hdl: 58, tg: 96 }, s: { phq9: 4, gad7: 5 }, idadeBio: 32.8, nota: 72, metas: [{ t: "Mais movimento", d: "Chegar a 150 min + 2 treinos de força", st: "and" }, { t: "Sono mais regular", d: "Mesmo horário 7 dias por semana", st: "and" }, { t: "Colesterol LDL", d: "Repetir exame em 6 meses", st: "and" }], nota_txt: "Ótima evolução. Vacinas ainda pendentes.", prev: { v_mama: "ok", v_colo: "ok", v_vacinas: "pend" }, proximo: (() => { const d = new Date(hoje); d.setMonth(d.getMonth() + 5); return iso(d); })() }
      ] },
    { id: "p2", nome: "Roberto Fictício", nasc: "1968-09-02", sexo: "M", altura: 176, tel: "47900000002", email: "", consentimento: mesesAtras(9),
      visitas: [
        { id: "v4", data: mesesAtras(8), tipo: "checkup", m: { peso: 94.2, cintura: 106, pas: 146, pad: 92 }, e: { glicemia: 118, hba1c: 6.1, ldl: 171, hdl: 38, tg: 236 }, s: { phq9: 3, gad7: 2 }, idadeBio: 63.1, nota: 46, metas: [{ t: "Pressão", d: "Medir em casa 3x por semana", st: "parc" }, { t: "Caminhar", d: "30 min por dia", st: "nao" }, { t: "Álcool", d: "No máximo 2 doses no fim de semana", st: "parc" }], nota_txt: "Pré-diabetes e pressão elevada. Encaminhado para reavaliação da pressão.", prev: { v_intestino: "pend", v_vacinas: "pend" } },
        { id: "v5", data: mesesAtras(2), tipo: "retorno", m: { peso: 92.1, cintura: 103, pas: 138, pad: 88 }, e: {}, s: {}, metas: [], nota_txt: "Retorno. Pressão melhor, peso -2 kg. Pedidos exames de controle.", proximo: mesesAtras(1) }
      ] },
    { id: "p3", nome: "Ana Demonstração", nasc: "1991-01-23", sexo: "F", altura: 158, tel: "47900000003", email: "ana@exemplo.invalid", consentimento: mesesAtras(3),
      visitas: [
        { id: "v6", data: mesesAtras(2), tipo: "checkup", m: { peso: 55.3, cintura: 70, pas: 108, pad: 70 }, e: { glicemia: 84, hba1c: 5.1, ldl: 96, hdl: 71, tg: 64 }, s: { phq9: 11, gad7: 12 }, idadeBio: 30.4, nota: 79, metas: [{ t: "Saúde mental", d: "Conversar sobre acompanhamento psicológico", st: "and" }, { t: "Força", d: "2 treinos por semana", st: "and" }, { t: "Vitamina D", d: "Sol 15 min por dia", st: "and" }], nota_txt: "Exames ótimos. Ansiedade moderada: combinado acompanhamento.", prev: { v_colo: "pend", v_vacinas: "ok" }, proximo: emDias(9) }
      ] }
  ] };
}

/* Próximo dia útil a partir de hoje + n (pula sábado e domingo) */
function diaUtil(n) { const d = new Date(hoje); let k = 0; while (k < n || d.getDay() === 0 || d.getDay() === 6) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0 && d.getDay() !== 6) k++; } return iso(d); }
function sementeAgenda() {
  const h = diaUtil(0), a = diaUtil(1), b = diaUtil(3);
  return { consultas: [
    { id: "a1", pid: "p3", nome: "Ana Demonstração", tel: "47900000003", data: h, hora: "09:00", dur: 30, tipo: "retorno", status: "confirmado", obs: "Retorno do humor e das metas.", lembrete: emDias(-1) },
    { id: "a2", pid: null, nome: "Carla Teste", tel: "47900000004", data: h, hora: "14:00", dur: 60, tipo: "primeira", status: "agendado", obs: "Primeiro check-up. Enviar a anamnese antes.", lembrete: null },
    { id: "a3", pid: "p1", nome: "Marina Exemplo", tel: "47900000001", data: a, hora: "10:30", dur: 30, tipo: "retorno", status: "agendado", obs: "Trazer carteira de vacinação.", lembrete: null },
    { id: "a4", pid: null, nome: "Paulo Simulado", tel: "47900000005", data: b, hora: "08:00", dur: 60, tipo: "primeira", status: "agendado", obs: "", lembrete: null }
  ] };
}

const ler = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const gravar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

const Dados = {
  _db: null, _ag: null, _docs: null,
  /* Pacientes */
  carregar() {
    if (this._db) return this._db;
    this._db = ler(CHAVE);
    if (!this._db || !Array.isArray(this._db.pacientes)) this._db = semente();
    // versões antigas da demonstração não tinham telefone
    const s = semente().pacientes;
    for (const p of this._db.pacientes) { const o = s.find(x => x.id === p.id); if (o && p.tel == null) { p.tel = o.tel; p.email = o.email; } }
    return this._db;
  },
  salvar() { gravar(CHAVE, this._db); },
  listar() { return this.carregar().pacientes; },
  obter(id) { return this.listar().find(p => p.id === id) || null; },
  metaStatus(pid, vid, k, st) { const v = this.obter(pid)?.visitas.find(x => x.id === vid); if (v && v.metas[k]) { v.metas[k].st = st; this.salvar(); } },
  async criarPaciente(d) {
    const p = { id: uid("p"), nome: d.nome, nasc: d.nasc, sexo: d.sexo, altura: d.altura, tel: d.tel, email: d.email, consentimento: iso(hoje), visitas: [] };
    this.listar().push(p); this.salvar(); return p;
  },
  /* Agenda */
  agenda() {
    if (this._ag) return this._ag;
    this._ag = ler(CHAVE_AG);
    if (!this._ag || !Array.isArray(this._ag.consultas)) this._ag = sementeAgenda();
    return this._ag;
  },
  consultas(data) { return this.agenda().consultas.filter(c => !data || c.data === data).sort((x, y) => (x.data + x.hora).localeCompare(y.data + y.hora)); },
  consultasDe(pid) { return this.consultas().filter(c => c.pid === pid); },
  salvarConsulta(c) {
    const A = this.agenda().consultas, i = A.findIndex(x => x.id === c.id);
    if (!c.id) c.id = uid("a");
    if (i >= 0) A[i] = c; else A.push(c);
    gravar(CHAVE_AG, this._ag); return c;
  },
  /* Documentos emitidos (pedido de exames, atestado, declaração) */
  docs() { if (!this._docs) { this._docs = ler(CHAVE_DOC); if (!Array.isArray(this._docs)) this._docs = []; } return this._docs; },
  registrarDoc(d) { d.id = uid("d"); d.criado = new Date().toISOString(); this.docs().unshift(d); this._docs = this._docs.slice(0, 200); gravar(CHAVE_DOC, this._docs); return d; },
  restaurar() { this._db = semente(); this._ag = sementeAgenda(); this._docs = []; this.salvar(); gravar(CHAVE_AG, this._ag); gravar(CHAVE_DOC, this._docs); }
};

/* Utilidades comuns às telas */
const U = {
  hoje, iso, mesesAtras, emDias,
  esc: t => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])),
  dataBR: s => s ? s.split("-").reverse().join("/") : "",
  idade: n => { const d = new Date(n + "T12:00:00"); let a = hoje.getFullYear() - d.getFullYear(); if (hoje < new Date(hoje.getFullYear(), d.getMonth(), d.getDate())) a--; return a; },
  iniciais: n => String(n || "?").split(" ").filter(Boolean).slice(0, 2).map(x => x[0]).join("").toUpperCase(),
  telBR: t => { const d = String(t || "").replace(/\D/g, ""); return d.length === 11 ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}` : d.length === 10 ? `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}` : t || ""; },
  /* Link do WhatsApp com a mensagem pronta: ela revisa e envia do próprio celular. */
  whats: (tel, msg) => { let d = String(tel || "").replace(/\D/g, ""); if (d && !d.startsWith("55")) d = "55" + d; return `https://wa.me/${d}?text=${encodeURIComponent(msg)}`; }
};

/* ============ Modo real: API do servidor ============ */
const REAL = window.MEDORA_MODO === "real";
let fila = Promise.resolve();
function aviso(msg) {
  let b = document.getElementById("medora-erro");
  if (!b) { b = document.createElement("div"); b.id = "medora-erro"; b.setAttribute("role", "alert");
    b.style.cssText = "position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:99;background:#8E1F23;color:#fff;font:700 14px/1.4 'Plus Jakarta Sans',system-ui,sans-serif;padding:10px 16px;border-radius:12px;max-width:calc(100vw - 24px);box-shadow:0 8px 24px rgba(0,0,0,.2)";
    document.body.appendChild(b); }
  b.textContent = msg; clearTimeout(aviso.t); aviso.t = setTimeout(() => b.remove(), 6000);
}
async function api(metodo, url, corpo) {
  const r = await fetch(url, { method: metodo, credentials: "same-origin", headers: corpo ? { "Content-Type": "application/json", "X-Medora": "1" } : { "X-Medora": "1" }, body: corpo ? JSON.stringify(corpo) : undefined });
  if (r.status === 401) { location.href = "/entrar.html?volta=" + encodeURIComponent(location.pathname + location.search + location.hash); throw new Error("sessão"); }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.erro || "Não foi possível salvar.");
  return j;
}
/* Gravações em fila, uma de cada vez: assim uma consulta nova recebe o id do servidor antes da próxima edição. */
const enfileira = fn => { fila = fila.then(fn).catch(e => { if (e.message !== "sessão") aviso("Não salvou: " + e.message + " Recarregue a página."); }); return fila; };
if (REAL) {
  Object.assign(Dados, {
    carregar() { return this._db || (this._db = { pacientes: [] }); },
    agenda() { return this._ag || (this._ag = { consultas: [] }); },
    docs() { return this._docs || (this._docs = []); },
    salvar() {},
    metaStatus(pid, vid, k, st) {
      const v = this.obter(pid)?.visitas.find(x => x.id === vid); if (!v || !v.metas[k]) return;
      v.metas[k].st = st; enfileira(() => api("PATCH", `/api/visitas/${vid}/metas`, { k, st }));
    },
    salvarConsulta(c) {
      const A = this.agenda().consultas;
      if (!c.id) { c.id = "tmp-" + Math.random().toString(36).slice(2); }
      if (!A.includes(c)) { const i = A.findIndex(x => x.id === c.id); if (i >= 0) A[i] = c; else A.push(c); }
      enfileira(async () => { const novo = await api("POST", "/api/consultas", { ...c, id: c.id.startsWith("tmp-") ? null : c.id }); c.id = novo.id; });
      return c;
    },
    registrarDoc(d) {
      d.id = "tmp-" + Math.random().toString(36).slice(2); d.criado = new Date().toISOString(); this._docs.unshift(d);
      enfileira(async () => { const r = await api("POST", "/api/documentos", d); d.id = r.id; d.criado = r.criado; });
      return d;
    },
    async criarPaciente(d) {
      const p = await api("POST", "/api/pacientes", d);
      this.carregar().pacientes.push(p); this.carregar().pacientes.sort((a, b) => a.nome.localeCompare(b.nome)); return p;
    },
    restaurar() {}
  });
}
const SEM_CONFIG = window.MEDORA_MODO === undefined; // config.js não carregou: sem conexão com o servidor
const pronto = SEM_CONFIG
  ? new Promise(() => { const f = () => aviso("Sem conexão com o servidor. Confira a internet e recarregue."); document.body ? f() : document.addEventListener("DOMContentLoaded", f); })
  : REAL
  ? api("GET", "/api/tudo").then(j => { Dados._db = { pacientes: j.pacientes }; Dados._ag = { consultas: j.consultas }; Dados._docs = j.docs; })
  : Promise.resolve();
// Avisos de "demonstração" somem no modo real
if (REAL) { const tira = () => document.querySelectorAll(".teste").forEach(e => e.remove()); tira(); document.addEventListener("DOMContentLoaded", tira); }

window.MEDORA = { Dados, U, real: REAL, pronto, api: REAL ? api : null };
})();
