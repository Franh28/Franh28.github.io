# Francisco Javier Herrera De Isla

Portfolio personal de Francisco Javier Herrera De Isla: ingeniero informático de software y seguridad de aplicaciones web.

Web estática (HTML, CSS y JavaScript, sin dependencias) publicada con GitHub Pages en https://franh28.github.io

## Estructura
```
index.html                 la web (Inicio, Skills, Proyectos, CV y Contacto)
assets/
  css/
    styles.css             estilos de la web
    terminal.css           estilos de la terminal
  js/
    main.js                lluvia Matrix, Formación, Skills, Proyectos, formulario y navegación
    terminal.js            terminal interactiva (/help, /about, /skills, /contact...); textos en el objeto DATA
  img/
    foto.png               foto de perfil
    favicon/               icono de la pestaña (SVG y PNG 512x512)
    icons/                 logos de las skills
    proyectos/             imágenes de las tarjetas de proyectos
  docs/
    CV_Francisco_Herrera.pdf
```

- Para añadir una skill: deja su logo en `assets/img/icons/` y añádela al array `bays` de `assets/js/main.js`.
- Para añadir un proyecto: deja su imagen en `assets/img/proyectos/` y añádelo al array `projects` de `assets/js/main.js`.
- Para cambiar el CV: sustituye `assets/docs/CV_Francisco_Herrera.pdf` manteniendo el mismo nombre.
