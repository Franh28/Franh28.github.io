/* Terminal interactiva del portfolio (comandos con barra: /help, /about...).
   Uso: <div class="term" data-term></div> + terminal.css + este script al final del body.
   Edita DATA para cambiar lo que responde. Acepta comandos con o sin barra. */
(() => {
  const DATA = {
    host: "fran-portfolio",
    nombre: "Francisco Javier Herrera De Isla",
    rol: "Desarrollador de software · aprendiz de seguridad web",
    about: "Estudio 4º de Ingeniería del Software en la Universidad de Sevilla. Construyo aplicaciones con Java, Spring Boot, Node.js y React, y aprendo a encontrar y corregir vulnerabilidades web con PortSwigger Academy y HTB Academy.",
    ahora: "Ahora mismo: 128 labs de PortSwigger resueltos y a punto de empezar la ruta CWES de HTB Academy. Nivel en seguridad: principiante.",
    skills: [["Lenguajes", "Java · Python · JavaScript · TypeScript · SQL"], ["Backend", "Spring Boot · Node.js · MySQL · APIs REST"], ["Frontend", "React · Astro · HTML · CSS"], ["Seguridad web", "Burp Suite · OWASP Top 10 · PortSwigger Academy · HTB Academy"], ["Herramientas", "Git · GitHub · Docker · Linux · Obsidian"]],
    formacion: [["PortSwigger Web Security Academy", "128 labs resueltos (Apprentice y Practitioner)"], ["HTB Academy · Web Penetration Tester (CWES)", "empiezo en diciembre de 2026 · examen previsto: febrero de 2027"], ["Grado en Ingeniería del Software (US)", "cursando 4º"]],
    proyectos: [["Cerebro digital", "notas y soluciones de 128 labs de PortSwigger en Obsidian", "Obsidian · Markdown · Burp Suite"], ["CTF con retos web propios", "plataforma CTFd con retos de SQLi, XSS y lógica de negocio (con Jaime García)", "Python · CTFd · Docker"], ["Pocket Imperium", "juego de mesa digital en tiempo real, proyecto de equipo de DP1", "Java 21 · Spring Boot · React · WebSockets"], ["Este portfolio", "web estática con terminal interactiva", "HTML · CSS · JavaScript · GitHub Pages"]],
    links: [["github", "github.com/Franh28", "https://github.com/Franh28"], ["linkedin", "in/francisco-javier-herrera", "https://www.linkedin.com/in/francisco-javier-herrera"], ["correo", "fran.herrera.isla@gmail.com", "mailto:fran.herrera.isla@gmail.com"]]
  };
  const BANNER = ["█▀▀ █▀█ ▄▀█ █▄ █", "█▀  █▀▄ █▀█ █ ▀█"].join("\n");

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pages = () => [...document.querySelectorAll(".page[id]")].map(p => p.id);
  const hello = () => { const h = new Date().getHours(); return h < 13 ? "Buenos días." : h < 21 ? "Buenas tardes." : "Buenas noches."; };
  const states = ["estado: nominal", "señal: limpia", "caché: templada", "hilos: en reposo", "entropía: estable"];
  const Q = ["Tu nombre", "Tu correo", "Mensaje"];

  const mount = el => {
    el.innerHTML = `
      <div class="t-bar"><i></i><i></i><i></i><span>visitor@${esc(DATA.host)}</span></div>
      <div class="t-out" aria-live="polite"></div>
      <div class="t-sug"></div>
      <label class="t-line"><span class="t-ps">$</span><input class="t-in" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Escribe un comando, por ejemplo /help"></label>
      <div class="t-status"><span class="t-path">~</span><span class="t-ver">${esc(DATA.host)} v1.0</span><span class="t-meta"></span><span>visitor@${esc(DATA.host)}</span></div>`;
    const out = el.querySelector(".t-out"), inp = el.querySelector(".t-in"), sug = el.querySelector(".t-sug");
    const pathEl = el.querySelector(".t-path"), meta = el.querySelector(".t-meta");
    const t0 = Date.now();
    let hist = [], pos = 0, cmds = 0, form = null, busy = false, qEl = null;

    const line = (html, cls) => { const d = document.createElement("div"); d.className = "t-l" + (cls ? " " + cls : ""); d.innerHTML = html; out.appendChild(d); out.scrollTop = out.scrollHeight; return d; };
    const block = html => line(html, "t-blk");
    const setPath = p => { pathEl.textContent = p; };
    const tick = () => {
      const s = Math.floor((Date.now() - t0) / 1000), up = s < 60 ? s + "s" : Math.floor(s / 60) + "m " + (s % 60) + "s";
      meta.textContent = `uptime: ${up} · cmds: ${cmds} · ${states[cmds % states.length]}`;
    };
    setInterval(tick, 1000); tick();

    const welcome = () => block(`<pre class="t-ascii">${BANNER}</pre><div class="t-h2">${esc(DATA.rol)}</div><div class="t-dim">${hello()}</div><div class="t-hi">Escribe '/help' para empezar.</div><div class="t-dim">Tab autocompleta · ↑↓ recorre el historial</div>`);

    const C = {
      help: ["ver los comandos", () => block(`<div class="t-hi">Comandos disponibles:</div>` + Object.entries(C).map(([k, [d]]) => `<div><span class="t-k">/${k}</span> <span class="t-dim">— ${esc(d)}</span></div>`).join(""))],
      about: ["quién soy", () => { setPath("~/about"); block(`<div class="t-hi t-big">${esc(DATA.nombre)}</div><div class="t-h2">${esc(DATA.rol)}</div><p>${esc(DATA.about)}</p><div class="t-dim">${esc(DATA.ahora)}</div>`); }],
      projects: ["proyectos", () => { setPath("~/projects"); block(DATA.proyectos.map(([n, d, s]) => `<div class="t-h2">${esc(n)}</div><div class="t-dim">${esc(d)}</div><div>&nbsp;&nbsp;<span class="t-lab">Stack</span> ${esc(s)}</div>`).join("<br>")); }],
      skills: ["tecnologías y herramientas", () => { setPath("~/skills"); block(`<div class="t-hi">Skills y herramientas</div>` + DATA.skills.map(([k, v]) => `<div class="t-lab">${esc(k)}</div><div>&nbsp;${esc(v)}</div>`).join("")); }],
      formacion: ["formación en seguridad", () => { setPath("~/formacion"); block(DATA.formacion.map(([n, e]) => `<div><span class="t-hi">●</span> ${esc(n)}</div><div class="t-dim">&nbsp;&nbsp;${esc(e)}</div>`).join("")); }],
      contact: ["enviarme un mensaje", () => { setPath("~/contact"); form = { step: 0, data: [] }; block(`<div class="t-hi">Formulario de contacto</div><div class="t-dim">Enter para seguir · Esc para cancelar</div>`); ask(); }],
      links: ["enlaces rápidos", () => block(DATA.links.map(([k, v, u]) => `<div><span class="t-lab">${esc(k.padEnd(9, " "))}</span>${u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(v)} ↗</a>` : `<span class="t-dim">${esc(v)}</span>`}</div>`).join(""))],
      whoami: ["comprobación de identidad", () => block(`<div>visitor</div><div class="t-dim">Estás en la terminal de ${esc(DATA.nombre.split(" ")[0])}. Navegador: ${esc((navigator.userAgent.match(/(Firefox|Edg|Chrome|Safari)\//) || ["", "desconocido"])[1])}.</div>`)],
      cd: ["ir a una página: /cd proyectos", a => {
        const p = (a[0] || "").replace(/^\/|\/$/g, "");
        if (pages().includes(p)) { location.hash = "#" + p; setPath("~/" + p); block(`<span class="t-dim">→ ${esc(p)}</span>`); }
        else block(`<span class="t-err">cd: no existe: ${esc(p || "(vacío)")}</span> <span class="t-dim">Páginas: ${pages().map(esc).join(", ")}</span>`);
      }],
      back: ["volver al inicio", () => { setPath("~"); if (pages().length) location.hash = "#" + pages()[0]; block(`<span class="t-dim">→ ~</span>`); }],
      theme: ["cambiar el tema de la terminal", () => { el.classList.toggle("t-light"); block(`<span class="t-dim">Tema: ${el.classList.contains("t-light") ? "claro" : "oscuro"}</span>`); }],
      history: ["comandos usados", () => block(hist.length ? hist.map((h, i) => `<div><span class="t-dim">${String(i + 1).padStart(3, " ")}</span>  ${esc(h)}</div>`).join("") : `<span class="t-dim">(vacío)</span>`)],
      clear: ["limpiar la pantalla (Ctrl+L)", () => { out.innerHTML = ""; }],
      welcome: ["repetir el mensaje de bienvenida", welcome],
      secret: ["???", () => block(`<div class="t-hi">FLAG{lee_siempre_el_codigo_fuente}</div><div class="t-dim">Pista: los mejores hallazgos están donde nadie mira.</div>`)]
    };

    const ask = () => { qEl = line(`<span class="t-dim">›</span> ${Q[form.step]} <span class="t-dim">(${form.step + 1}/3)</span>:`); inp.placeholder = Q[form.step].toLowerCase() + "…"; };
    const formInput = v => {
      if (!v.trim()) { line(`<span class="t-err">Escribe algo o pulsa Esc para cancelar.</span>`); return; }
      if (form.step === 1 && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim())) { line(`<span class="t-err">Ese correo no parece válido.</span>`); return; }
      qEl.innerHTML = `<span class="t-hi">✓</span> ${Q[form.step]}: ${esc(v)}`;
      form.data.push(v.trim()); form.step++;
      if (form.step < 3) { ask(); return; }
      block(`<div class="t-hi">✓ Mensaje enviado (no de verdad: esto es una demo)</div><div class="t-dim">De: ${esc(form.data[0])} (${esc(form.data[1])})</div><div class="t-dim">"${esc(form.data[2])}"</div>`);
      form = null; inp.placeholder = ""; setPath("~");
    };

    const run = raw => {
      if (form) { formInput(raw); return; }
      const v = raw.trim();
      if (!v) return;
      hist.push(v); pos = hist.length; cmds++; tick();
      line(`<span class="t-ps">$</span> ${esc(v)}`, "t-echo");
      const [c, ...a] = v.split(/\s+/);
      const k = c.replace(/^\//, "").toLowerCase();
      if (!C[k]) { block(`<span class="t-err">Comando no encontrado: ${esc(c)}</span>. Prueba <span class="t-k">/help</span>.`); return; }
      if (k === "clear" || k === "contact") { C[k][1](a); return; }
      busy = true;
      const w = line(`<span class="t-spin">⠋</span> Trabajando…`, "t-work");
      const fr = "⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏"; let i = 0;
      const sp = setInterval(() => { w.firstChild.textContent = fr[++i % fr.length]; }, 70);
      setTimeout(() => { clearInterval(sp); w.remove(); busy = false; C[k][1](a); }, matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : 380);
    };

    const suggest = () => {
      const v = inp.value.trim().replace(/^\//, "").toLowerCase();
      const m = form ? [] : Object.keys(C).filter(k => !v || k.startsWith(v)).slice(0, v ? 6 : 5);
      sug.innerHTML = m.map(k => `<button type="button" data-c="/${k}">/${k}</button>`).join("");
    };
    sug.addEventListener("click", e => { const b = e.target.closest("button"); if (b && !busy) { run(b.dataset.c); inp.value = ""; suggest(); inp.focus({ preventScroll: true }); } });
    inp.addEventListener("input", suggest);
    inp.addEventListener("keydown", e => {
      if (e.key === "Enter") { if (busy) return; run(inp.value); inp.value = ""; suggest(); }
      else if (e.key === "Escape" && form) { form = null; inp.placeholder = ""; setPath("~"); line(`<span class="t-dim">Formulario cancelado.</span>`); suggest(); }
      else if (e.key === "ArrowUp" && !form) { if (pos > 0) inp.value = hist[--pos]; e.preventDefault(); }
      else if (e.key === "ArrowDown" && !form) { pos = Math.min(pos + 1, hist.length); inp.value = hist[pos] || ""; e.preventDefault(); }
      else if (e.key === "Tab") {
        e.preventDefault();
        const parts = inp.value.split(" ");
        if (parts.length > 1 && /^\/?cd$/.test(parts[0])) { const m = pages().filter(p => p.startsWith(parts[1])); if (m.length === 1) inp.value = parts[0] + " " + m[0]; }
        else { const v = parts[0].replace(/^\//, ""); const m = Object.keys(C).filter(k => k.startsWith(v)); if (m.length === 1) inp.value = "/" + m[0] + " "; }
        suggest();
      }
      else if (e.key === "l" && e.ctrlKey) { e.preventDefault(); out.innerHTML = ""; }
    });
    el.addEventListener("click", e => { if (!e.target.closest("a,button") && !String(getSelection())) inp.focus({ preventScroll: true }); });
    welcome(); suggest();
  };
  document.querySelectorAll("[data-term]").forEach(mount);
})();
