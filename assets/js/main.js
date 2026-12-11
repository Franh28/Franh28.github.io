{
  const $ = id => document.getElementById(id);
  // Lluvia tipo Matrix: columnas que caen a lo ancho de todo el hero
  {
    const cv = $("rain"), ctx = cv.getContext("2d");
    const ch = "01ABCDEF<>/{}#$アカサタナハマヤラワ";
    const fs = 14, still = matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0, h = 0, drops = [], speeds = [];
    const pick = () => ch[Math.floor(Math.random() * ch.length)];
    const resize = () => {
      const dpr = devicePixelRatio || 1, b = cv.getBoundingClientRect();
      w = b.width; h = b.height;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${fs}px "JetBrains Mono", monospace`;
      const cols = Math.ceil(w / fs), rows = Math.ceil(h / fs);
      drops = Array.from({length:cols}, (_, i) => drops[i] ?? -Math.random() * rows);
      speeds = Array.from({length:cols}, (_, i) => speeds[i] ?? .4 + Math.random() * .7);
      if (still.matches) staticFrame();
    };
    const staticFrame = () => {
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = "#9a9aa2";
      for (let x = 0; x < w; x += fs) for (let y = fs; y < h; y += fs) if (Math.random() < .3) ctx.fillText(pick(), x, y);
    };
    const step = () => {
      // desvanece lo dibujado (deja ver el degradado del hero por debajo)
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,.09)"; ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
      for (let i = 0; i < drops.length; i++) {
        const y = drops[i] * fs;
        if (y > 0) {
          ctx.fillStyle = "#c4c4ca"; ctx.fillText(pick(), i * fs, y - fs);
          ctx.fillStyle = "#ffffff"; ctx.fillText(pick(), i * fs, y);
        }
        drops[i] += speeds[i];
        if (y > h && Math.random() > .975) { drops[i] = 0; speeds[i] = .4 + Math.random() * .7; }
      }
    };
    let last = 0;
    const loop = t => {
      requestAnimationFrame(loop);
      if (still.matches || !cv.offsetParent || t - last < 50) return;
      last = t; step();
    };
    new ResizeObserver(resize).observe(cv);
    resize(); requestAnimationFrame(loop);
  }

  const tabs = [
    ["PortSwigger Web Security Academy", ["128 labs resueltos","Apprentice y Practitioner","Burp Suite"], "Notas y soluciones de cada lab en mi repo Cerebro digital."],
    ["HTB Academy · Web Penetration Tester (CWES)", ["Empiezo en diciembre de 2026","Ruta CWES"], "Objetivo: examen CWES a principios de febrero de 2027."],
    ["Ingeniería del Software, Universidad de Sevilla", ["4º curso","Java","Spring Boot","React"], ""],
    ["Ingeniería Informática – Ingeniería del Software · Universidad de Sevilla", ["Desde 2023","4º curso"], "Grado en Ingeniería Informática, mención en Ingeniería del Software."]
  ];
  const tabsets = [[3,0,1]];
  const showTab = i => {
    for (const b of $("tabs").children) b.setAttribute("aria-selected", b.dataset.t == i);
    $("tabp").innerHTML = tabsets[i].map(k => { const [t,c,p] = tabs[k]; return `<div class="panel"><h3>${t}</h3><div class="chips">${c.map((x,j) => `<span${j ? "" : ' class="on"'}>${x}</span>`).join("")}</div>${p ? `<p style="margin-top:10px;font-size:13.5px;color:var(--mut)">${p}</p>` : ""}</div>`; }).join("");
  };
  $("tabs").addEventListener("click", e => { const b = e.target.closest("button"); if (b) showTab(+b.dataset.t); });
  showTab(0);

  const bays = [
    ["Herramientas de seguridad", [["burpsuite","Burp Suite"],["owasp","OWASP Top 10"],["portswigger","PortSwigger"],["hackthebox","HTB Academy"],["kalilinux","Kali Linux"],["wireshark","Wireshark"]]],
    ["Lenguajes", [["java","Java"],["python","Python"],["javascript","JavaScript"],["typescript","TypeScript"],["sql","SQL"]]],
    ["Web y backend", [["springboot","Spring Boot"],["react","React"],["nodedotjs","Node.js"],["astro","Astro"],["mysql","MySQL"],["docker","Docker"]]],
    ["Herramientas", [["git","Git"],["github","GitHub"],["linux","Linux"],["obsidian","Obsidian"]]]
  ];
  $("bays").innerHTML = bays.map(([t,items]) => `<div class="panel bev"><div class="in"><span class="ticks"><i></i><i></i><i></i><i></i></span><h3 style="font-size:18px;margin-bottom:14px">${t}</h3><div class="tools">${items.map(([a,n]) => `<div class="tool"><b><img src="assets/img/icons/${a}.svg" alt="" loading="lazy"></b>${n}</div>`).join("")}</div></div></div>`).join("");

  const projects = [
    ["Cerebro digital","Mis notas de PortSwigger Academy en Obsidian: teoría, chuleta y solución de cada laboratorio, organizadas por tema y nivel.","Obsidian · Markdown · Burp Suite","128","labs resueltos · 21 temas","https://github.com/Franh28/Cerebro-digital","cerebro"],
    ["CTF con retos web propios","Plataforma CTF basada en CTFd con retos propios de SQL injection, XSS y lógica de negocio. Me encargué del despliegue con Docker Compose, la plantilla de retos y las pistas.","Python · CTFd · Docker","4","retos web propios","https://github.com/Franh28/CTFd","ctf"],
    ["Pocket Imperium","Juego de mesa digital con partidas en tiempo real, chat y estadísticas, hecho en equipo para la asignatura DP1. Trabajé en el tablero y la puntuación del frontend, la paginación de usuarios y los tests de controladores.","Java 21 · Spring Boot · React · WebSockets","6","personas en el equipo","https://github.com/gii-is-DP1/dp1-2025-2026-l4-3","pocket"],
    ["Senku automático","Sistema de planificación automática que resuelve el Senku (solitario), hecho en pareja para la asignatura de IA. Modelamos el juego en PDDL y comparamos el planificador Fast Downward con un Beam Search propio en Python, guiado por una heurística Pagoda. Nuestro Beam Search resolvió los 4 tableros en menos de 5 s.","Python · PDDL · Unified Planning · Fast Downward","4","tableros resueltos · < 5 s cada uno","https://github.com/JaimeGarcia2005/senku_ia","senku"],
    ["Este portfolio","Web estática con terminal interactiva, publicada en GitHub Pages.","HTML · CSS · JavaScript","/help","prueba la terminal","https://github.com/Franh28/Franh28.github.io","portfolio"]
  ];
  $("projects").innerHTML = projects.map(([t,d,g,n,sub,u,img]) => `<article class="panel bev proj"><div class="in"><div class="shot"><img src="assets/img/proyectos/${img}.svg" alt="" loading="lazy"></div><h3>${t}</h3>${n ? `<div class="stat"><b>${n}</b><small>${sub}</small></div>` : ""}<p>${d}</p><div class="tg">${g}</div><div class="row"><a class="btn" href="${u}" style="min-height:38px;padding:6px 14px">Código ↗</a></div></div></article>`).join("");

  // Formulario de contacto.
  // Con FORMSPREE_ID vacío, "Enviar" abre el programa de correo del visitante con el mensaje ya escrito.
  // Para recibir los mensajes directamente: crea un formulario en https://formspree.io y pega aquí su ID
  // (lo que va después de /f/ en la URL que te dan, p. ej. "xyzabcd").
  const FORMSPREE_ID = "xvkrkayy";
  {
    const form = $("form"), out = $("ok"), btn = $("f-btn");
    const say = (msg, err) => { out.textContent = msg; out.classList.toggle("err", !!err); };
    const mailto = document.querySelector('a[href^="mailto:"]')?.getAttribute("href");
    // Pop-up de "¡Mensaje enviado!": se cierra con el botón, con Esc o pulsando fuera
    const sent = $("sent");
    const showSent = () => sent.showModal ? sent.showModal() : say("¡Mensaje enviado! Te responderé lo antes posible.");
    sent.addEventListener("click", e => { if (e.target === sent) sent.close(); });
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const f = { n: $("f-n"), e: $("f-e"), s: $("f-s"), m: $("f-m") };
      const bad = [
        [f.n, !f.n.value.trim()],
        [f.e, !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.e.value.trim())],
        [f.m, f.m.value.trim().length < 10]
      ];
      for (const [el, wrong] of bad) el.setAttribute("aria-invalid", wrong);
      const first = bad.find(([, wrong]) => wrong);
      if (first) { first[0].focus(); return say("Revisa los campos marcados: nombre, un correo válido y un mensaje de al menos 10 caracteres.", true); }
      if (form.elements._gotcha.value) return; // bot

      const asunto = f.s.value.trim() || "Contacto desde el portfolio";
      if (!FORMSPREE_ID) {
        const body = `${f.m.value.trim()}\n\n— ${f.n.value.trim()} (${f.e.value.trim()})`;
        location.href = `${mailto}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(body)}`;
        return say("Se ha abierto tu programa de correo con el mensaje listo. Si no se abre, escríbeme directamente al correo de abajo.");
      }
      btn.disabled = true; btn.textContent = "Enviando…"; say("");
      try {
        const data = new FormData(form); data.set("_subject", asunto); data.set("_replyto", f.e.value.trim());
        const r = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, { method: "POST", body: data, headers: { Accept: "application/json" } });
        if (!r.ok) {
          const j = await r.json().catch(() => ({}));
          throw new Error(j.errors?.map(x => x.message).join(" ") || "");
        }
        form.reset(); say(""); showSent();
      } catch (err) {
        say(`No se ha podido enviar${err.message ? ` (${err.message})` : ""}. Prueba de nuevo o escríbeme directamente al correo de abajo.`, true);
      } finally { btn.disabled = false; btn.textContent = "Enviar"; }
    });
  }

  // Enlaces externos (GitHub, LinkedIn, código…) en una pestaña nueva
  for (const a of document.querySelectorAll('a[href^="http"]')) { a.target = "_blank"; a.rel = "noopener noreferrer"; }

  // Menú de tres líneas (móvil)
  const header = document.querySelector("header"), menuBtn = $("menu-btn");
  const setMenu = open => {
    header.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  };
  menuBtn.addEventListener("click", () => setMenu(!header.classList.contains("open")));
  $("nav").addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  addEventListener("keydown", e => { if (e.key === "Escape" && header.classList.contains("open")) { setMenu(false); menuBtn.focus(); } });
  document.addEventListener("click", e => { if (!header.contains(e.target)) setMenu(false); });

  const pages = [...document.querySelectorAll(".page")], navs = [...document.querySelectorAll(".links a")];
  const route = () => {
    const id = location.hash.slice(1), cur = pages.some(p => p.id === id) ? id : "inicio";
    for (const p of pages) p.hidden = p.id !== cur;
    for (const a of navs) a.getAttribute("href") === "#" + cur ? a.setAttribute("aria-current","page") : a.removeAttribute("aria-current");
    window.scrollTo(0, 0);
  };
  addEventListener("hashchange", route); route();
}
