/* Selene: respuestas escritas de antemano sobre el portafolio. No usa IA ni envía nada. */
(() => {
const { t, onLang } = CDL;
const HI = ["Hola, soy Selene. Pregúntame lo que quieras saber de Cristian.", "Hi, I'm Selene. Ask me what you'd like to know about Cristian."];
const QA = [
  [["¿Busca empleo?", "Is he open to work?"], ["Sí, busca un puesto en seguridad, en Santo Domingo o remoto. También toma proyectos freelance.", "Yes, he's looking for a security role, in Santo Domingo or remote. He also takes freelance projects."], "contact.html"],
  [["¿Qué certificaciones tiene?", "What certifications?"], ["La CJCA de Hack The Box, dos cursos de Cisco NetAcad y uno de INDOTEL. Lo próximo es la CPTS.", "Hack The Box's CJCA, two Cisco NetAcad courses and one from INDOTEL. The CPTS is next."], "about.html#certificaciones"],
  [["¿Qué ha construido?", "What has he built?"], ["Más de 130 niveles de laboratorio vulnerables, D-Luna Learning, Code Battle y otros proyectos.", "More than 130 vulnerable lab levels, D-Luna Learning, Code Battle and other projects."], "projects.html"],
  [["¿Cómo trabaja?", "How does he work?"], ["Por fases, desde el alcance firmado hasta el re-test, con evidencia de cada hallazgo.", "In phases, from signed scope to retest, with evidence for every finding."], "methodology.html"],
  [["¿Qué servicios ofrece?", "What services?"], ["Pentesting y auditorías web, escaneos, revisión de nube, hardening, reportes y desarrollo.", "Web pentesting and audits, scans, cloud reviews, hardening, reports and development."], "services.html"],
];
const el = document.createElement("section");
el.className = "selene"; el.hidden = true; el.setAttribute("aria-label", "Selene");
el.innerHTML = '<header>Selene<button type="button">×</button></header><div class="msgs" aria-live="polite"></div><div class="chips"></div>';
document.body.append(el);
const msgs = el.querySelector(".msgs"), chips = el.querySelector(".chips"), btn = document.getElementById("seleneBtn");
function say(text, mine, href) {
  const d = document.createElement("div");
  d.textContent = text;
  if (mine) d.className = "me";
  if (href) { const a = document.createElement("a"); a.href = "/" + href; if (location.protocol === "file:") a.href = href; a.textContent = t("Ver más", "See more"); d.append(" ", a); }
  msgs.append(d);
  msgs.scrollTop = msgs.scrollHeight;
}
function reset() {
  msgs.textContent = chips.textContent = "";
  el.querySelector("header button").setAttribute("aria-label", t("Cerrar", "Close"));
  say(t(...HI));
  for (const [q, a, href] of QA) {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = t(...q);
    b.onclick = () => { say(t(...q), true); setTimeout(() => say(t(...a), false, href), 260); };
    chips.append(b);
  }
}
function toggle(show = el.hidden) {
  el.hidden = !show;
  btn.setAttribute("aria-expanded", show);
  (show ? chips.firstChild : btn).focus({ preventScroll: true });
}
el.querySelector("header button").onclick = () => toggle(false);
el.addEventListener("keydown", (e) => { if (e.key === "Escape") toggle(false); });
onLang.push(reset);
reset();
CDL.selene = { toggle: () => toggle() };
})();
