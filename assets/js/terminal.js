/* Modo terminal: panel lateral que navega el sitio y sigue abierto al cambiar de página.
   Archivo generado por fuente/build.py, se edita en fuente/terminal.js */
(() => {
const { t, setLang } = CDL;
const SERVICES = [["escaneo", "Escaneo de vulnerabilidades", "Vulnerability scanning"], ["auditoria-web", "Auditoría de seguridad web", "Web security audit"], ["pentest-web", "Pentesting web autorizado", "Authorized web pentest"], ["cloud", "Revisión de configuración cloud", "Cloud config review"], ["hardening", "Hardening", "Hardening"], ["reportes", "Reportes de seguridad", "Security reports"], ["desarrollo-web", "Desarrollo web", "Web development"], ["sistemas", "Sistemas a medida", "Custom systems"]];
const PAGES = { home: "index.html", projects: "projects.html", about: "about.html", certs: "about.html#certificaciones", methodology: "methodology.html", services: "services.html", contact: "contact.html" };
const ALIAS = { "~": "home", "..": "home", "/": "home", index: "home", inicio: "home", proyectos: "projects", sobre: "about", certificates: "certs", certificaciones: "certs", metodologia: "methodology", "metodología": "methodology", servicios: "services", contacto: "contact" };
const HELP = [["ls", "lista las páginas", "list pages"], ["cd <página>", "visita una página", "visit a page"], ["pwd", "página actual", "current page"], ["whoami", "quién soy", "who I am"], ["certs", "certificaciones", "certifications"], ["projects", "proyectos", "projects"], ["services", "servicios", "services"], ["hire <n>", "consulta un servicio por WhatsApp", "ask about a service on WhatsApp"], ["contact", "datos de contacto", "contact info"], ["history", "comandos usados", "command history"], ["lang es|en", "cambia el idioma", "switch language"], ["clear", "limpia la terminal", "clear the terminal"], ["exit", "cierra la terminal", "close the terminal"]];
const CMDS = [...HELP.map((h) => h[0].split(" ")[0]), "help"];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const url = (p) => (location.protocol === "file:" ? "" : "/") + p;
let st = { on: false, out: "", hist: [], going: null };
try { st = { ...st, ...JSON.parse(sessionStorage.getItem("cdl-term") || "{}") }; } catch {}

const el = document.createElement("aside");
el.className = "term"; el.hidden = true; el.setAttribute("aria-label", "Terminal");
el.innerHTML = '<div class="grip"></div><header><span>deluna@kali</span><button type="button"></button></header><div class="out" aria-live="polite"></div><label><span>$</span><input autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Comando"></label>';
document.body.append(el);
const out = el.querySelector(".out"), inp = el.querySelector("input"), btn = document.getElementById("termBtn"), close = el.querySelector("header button");
let at = st.hist.length;

function save() { st.out = out.innerHTML.slice(-20000); try { sessionStorage.setItem("cdl-term", JSON.stringify(st)); } catch {} }
function put(html) { out.insertAdjacentHTML("beforeend", html + "\n"); out.scrollTop = out.scrollHeight; save(); }
const dim = (s) => `<span class="dim">${s}</span>`;
const table = (rows) => put(rows.map(([a, b]) => `${esc(a).padEnd(16 + esc(a).length - a.length)}${dim(b)}`).join("\n"));
const waLink = (s) => "https://wa.me/18492591279?text=" + encodeURIComponent(t(`Hola Cristian, vi tu portafolio y me interesa el servicio de ${s[1]}. ¿Podemos hablar?`, `Hi Cristian, I saw your portfolio and I'm interested in your ${s[2]} service. Can we talk?`));

function cd(arg) {
  let k = (arg || "home").toLowerCase().replace(/^\.?\/(?=.)/, "").replace(/\.html$/, "");
  k = ALIAS[k] || k;
  if (!Object.hasOwn(PAGES, k)) return put(`cd: ${esc(arg)}: ${t("no existe esa página. Prueba con ls.", "no such page. Try ls.")}`);
  const target = new URL(url(PAGES[k]), location.href);
  const here = location.pathname.replace(/\/$/, "/index.html").replace(/\.html$/, "");
  if (target.pathname.replace(/\.html$/, "") === here) {
    put(t("Acceso concedido: ", "Access granted: ") + k);
    if (target.hash) location.hash = target.hash; else scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  st.going = k; save(); location.href = target.href;
}

function run(line) {
  put(`${dim("$")} <span class="cmd">${esc(line)}</span>`);
  line = line.trim();
  if (!line) return;
  st.hist = [...st.hist, line].slice(-60); at = st.hist.length;
  const [cmd, ...rest] = line.split(/\s+/), arg = rest.join(" ");
  switch (cmd.toLowerCase()) {
    case "help": table(HELP.map((h) => [h[0], t(h[1], h[2])])); put(dim(t("Tab autocompleta, flechas para el historial, Esc cierra.", "Tab completes, arrows for history, Esc closes."))); break;
    case "ls": put(Object.keys(PAGES).join("  ")); break;
    case "cd": cd(arg); break;
    case "pwd": put("/home/deluna/" + (location.pathname.split("/").pop() || "index.html").replace(".html", "")); break;
    case "whoami": put("Cristian De Luna"); table([["rol", t("pentester junior", "junior pentester")], ["cert", "HTB CJCA"], [t("enfoque", "focus"), t("aplicaciones web", "web applications")], [t("sigue", "next"), "HTB CPTS, OSCP"], ["base", "Santo Domingo, RD"]].map((r, i) => (i ? r : [t("rol", "role"), r[1]]))); break;
    case "certs": table([["HTB CJCA", "HTBCERT-1EEEAABC33"], ["CCNA ITN", "Cisco NetAcad"], ["IT Essentials", "Cisco NetAcad"], [t("Ciberseguridad", "Cybersecurity"), "INDOTEL, 80 h"]]); break;
    case "projects": table([["laboratorios", "github.com/cdelunasec/laboratorios"], ["D-Luna Learning", "delunalearning.do"], ["Code Battle", "regex-battle.pwnotes.workers.dev"], ["CJCA Trainer", "cjca-trainer.pwnotes.workers.dev"], ["DL-Stock", t("sin enlace público", "no public link")], ["PWNotes", t("uso privado", "private use")]]); break;
    case "services": put(SERVICES.map((s, i) => `${i + 1}  ${esc(t(s[1], s[2]))}`).join("\n")); put(dim(t("Usa hire y el número.", "Use hire and the number."))); break;
    case "hire": {
      const s = SERVICES[Number(arg) - 1];
      if (!s) { put(t("Uso: hire 1-8. Mira la lista con services.", "Usage: hire 1-8. See the list with services.")); break; }
      put(`${esc(t(s[1], s[2]))}: <a href="${esc(waLink(s))}" target="_blank" rel="noopener">${t("abrir WhatsApp", "open WhatsApp")}</a>`);
      window.open(waLink(s), "_blank", "noopener"); break;
    }
    case "contact": table([[t("correo", "email"), "cdeluna.sec@gmail.com"], ["linkedin", "in/cristian-de-luna-a615993aa"], ["github", "cdelunasec"]]); break;
    case "history": put(st.hist.map((h, i) => `${String(i + 1).padStart(3)}  ${esc(h)}`).join("\n")); break;
    case "lang": if (arg === "es" || arg === "en") { setLang(arg); put("ok"); } else put("lang es|en"); break;
    case "clear": out.textContent = ""; save(); break;
    case "echo": put(esc(arg)); break;
    case "sudo": put(t("visitante no está en el archivo sudoers. Este incidente será reportado.", "guest is not in the sudoers file. This incident will be reported.")); break;
    case "rm": put(t("rm: permiso denegado. Buen intento.", "rm: permission denied. Nice try.")); break;
    case "exit": hide(); break;
    default: put(`${esc(cmd)}: ${t("comando no encontrado. Escribe help.", "command not found. Type help.")}`);
  }
}

function show(focus = true) {
  st.on = true; el.hidden = false; document.body.classList.add("has-term"); btn.setAttribute("aria-pressed", "true");
  if (!out.textContent) put(t("Navega el portafolio desde aquí. Escribe <b>help</b> para empezar.", "Browse the portfolio from here. Type <b>help</b> to start."));
  save();
  if (focus) inp.focus({ preventScroll: true });
}
function hide() { st.on = false; save(); el.hidden = true; document.body.classList.remove("has-term"); btn.setAttribute("aria-pressed", "false"); btn.focus({ preventScroll: true }); }

inp.addEventListener("keydown", (e) => {
  if (e.key === "Enter") { const v = inp.value; inp.value = ""; run(v); }
  else if (e.key === "Escape") { e.stopPropagation(); hide(); }
  else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
    e.preventDefault();
    at = Math.max(0, Math.min(st.hist.length, at + (e.key === "ArrowUp" ? -1 : 1)));
    inp.value = st.hist[at] || "";
  } else if (e.key === "Tab" && inp.value) {
    e.preventDefault();
    const p = inp.value.split(/\s+/), pool = p.length > 1 ? (p[0] === "cd" ? Object.keys(PAGES) : []) : CMDS;
    const m = pool.filter((c) => c.startsWith(p[p.length - 1]));
    if (m.length === 1) inp.value = p.length > 1 ? "cd " + m[0] : m[0] + " "; else if (m.length) put(dim(m.join("  ")));
  }
});
out.addEventListener("click", () => { if (!String(getSelection())) inp.focus({ preventScroll: true }); });
close.onclick = hide;
const label = () => (close.textContent = t("Cerrar", "Close"));
CDL.onLang.push(label); label();

const grip = el.querySelector(".grip");
grip.onpointerdown = (e) => grip.setPointerCapture(e.pointerId);
grip.onpointermove = (e) => { if (grip.hasPointerCapture(e.pointerId)) document.body.style.setProperty("--tw", Math.max(320, Math.min(innerWidth - 860, innerWidth - e.clientX)) + "px"); };

CDL.terminal = {
  toggle: () => (el.hidden ? show() : hide()),
  restore() {
    out.innerHTML = st.out;
    const k = st.going; st.going = null;
    show(!!k);
    if (k) put(t("Acceso concedido: ", "Access granted: ") + k);
    out.scrollTop = out.scrollHeight;
  },
};
})();
