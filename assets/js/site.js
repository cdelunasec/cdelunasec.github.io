/* cdeluna.sec: idioma, tema, menú y contacto. La terminal y Selene se cargan solo cuando se abren. */
(() => {
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const root = document.documentElement, body = document.body;
const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
const base = document.currentScript.src.replace(/site\.js.*$/, "");
const onLang = [];
const CDL = (window.CDL = {
  get lang() { return root.dataset.lang; },
  t: (es, en) => (root.dataset.lang === "en" ? en : es),
  setLang, onLang,
});

/* idioma */
function setLang(l) {
  root.dataset.lang = root.lang = l;
  save("cdl-lang", l);
  const b = $("#langBtn");
  b.textContent = l === "es" ? "EN" : "ES";
  b.setAttribute("aria-label", l === "es" ? "Switch to English" : "Cambiar a español");
  document.title = body.dataset[l === "es" ? "titleEs" : "titleEn"];
  $$("[data-href-es]").forEach((a) => (a.href = a.getAttribute("data-href-" + l)));
  $$("option[data-es]").forEach((o) => (o.textContent = o.dataset[l]));
  onLang.forEach((f) => f());
}
$("#langBtn").onclick = () => setLang(CDL.t("en", "es"));
if (CDL.lang === "en") setLang("en");

/* tema */
$("#themeBtn").onclick = () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  save("cdl-theme", next);
};

/* menú en pantallas pequeñas */
const menu = $("#menuBtn"), links = $("#links");
const toggleMenu = (open) => { links.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); };
menu.onclick = () => toggleMenu(!links.classList.contains("open"));
document.addEventListener("click", (e) => { if (!e.target.closest(".nav")) toggleMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") toggleMenu(false); });

/* el metal refleja la luz hacia el cursor */
const metal = $$(".metal");
if (metal.length && matchMedia("(pointer:fine)").matches) {
  let frame = 0;
  addEventListener("pointermove", (e) => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      for (const m of metal) {
        const r = m.getBoundingClientRect();
        const to = (Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180) / Math.PI + 58;
        const from = m._a ?? 210;
        m._a = from + ((((to - from) % 360) + 540) % 360) - 180; // siempre por el camino corto
        m.style.setProperty("--a", m._a + "deg");
      }
    });
  }, { passive: true });
}

/* abrir el desplegable al que apunta la dirección */
const openHash = () => {
  const d = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
  if (d && d.tagName === "DETAILS") { d.open = true; d.scrollIntoView(); }
};
addEventListener("hashchange", openHash);
openHash();

/* contacto */
const copy = $("#copyMail");
if (copy) copy.onclick = async () => {
  const html = copy.innerHTML;
  try { await navigator.clipboard.writeText(copy.dataset.mail); copy.textContent = CDL.t("Copiado", "Copied"); }
  catch { copy.textContent = CDL.t("Selecciona y copia", "Select and copy"); }
  setTimeout(() => (copy.innerHTML = html), 1800);
};
const form = $("#waForm");
if (form) form.onsubmit = (e) => {
  e.preventDefault();
  const name = $("#wName").value.trim(), why = $("#wSvc").selectedOptions[0].dataset[CDL.lang], msg = $("#wMsg").value.trim();
  const text = CDL.t(`Hola Cristian, soy ${name}. Te escribo desde tu portafolio por: ${why}.`, `Hi Cristian, I'm ${name}. Reaching out from your portfolio about: ${why}.`) + (msg ? "\n\n" + msg : "");
  window.open("https://wa.me/18492591279?text=" + encodeURIComponent(text), "_blank", "noopener");
};

/* extras bajo demanda */
const loaded = {};
const load = (name) => (loaded[name] ??= new Promise((ok, fail) => {
  const s = document.createElement("script");
  s.src = base + name + ".js";
  s.onload = ok;
  s.onerror = () => { delete loaded[name]; s.remove(); fail(); };
  body.append(s);
}));
$("#termBtn").onclick = () => load("terminal").then(() => CDL.terminal.toggle(), () => {});
$("#seleneBtn").onclick = () => load("selene").then(() => CDL.selene.toggle(), () => {});
try { if (JSON.parse(sessionStorage.getItem("cdl-term") || "{}").on) load("terminal").then(() => CDL.terminal.restore(), () => {}); } catch {}
})();
