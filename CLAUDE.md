# CLAUDE.md — Web de Álvaro Ayuso

## Qué es este proyecto
Web personal de **Álvaro Ayuso**, percusionista y músico electrónico (Logroño, 2000; basado en Bern, estudia en la HKB). Sitio **estático** (HTML/CSS/JS, sin framework). Una sola página larga (`index.html`) con secciones ancladas. Desplegado en **Netlify** con **despliegue continuo**: cada `git push` a la rama `main` de GitHub republica el sitio solo.

## Cómo trabajar conmigo (Álvaro)
- Estoy **aprendiendo desarrollo web**. Explícame los cambios y el porqué mientras los haces, en lenguaje claro; no solo "hecho".
- Respóndeme en **español**.
- Antes de cambios grandes, propón el plan y espera mi OK.
- Formato sobrio, sin florituras.

## Estructura del repo
- `index.html` — el HTML del sitio: una sola página larga con secciones ancladas.
- `styles.css` — todo el CSS.
- `main.js` — todo el JS: navegación entre secciones, scroll-reveal, velo del vídeo de
  fondo, carga diferida de los vídeos y el cambio ES/EN (los textos en español viven aquí,
  en el objeto `const ES`). **Va al final del `<body>` y sin `async` ni `defer`**: construye
  el diccionario de inglés leyendo el DOM al cargar, así que si se mueve al `<head>` el
  diccionario sale vacío y la web se queda en blanco al pulsar EN.
- `images/` — fotos optimizadas (~2000px, calidad 82).
- `video/parawebvideo-web.mp4` — vídeo textural del hero (mudo, en loop).
- `DESIGN.md` — **sistema de diseño. Léelo SIEMPRE antes de tocar estilo.**
- `.gitignore` — ignora `.DS_Store`.
- Remoto: GitHub `alvaroayuso/mi-web`. Hosting: Netlify (auto-deploy desde `main`).

## Sistema de diseño (resumen; el detalle está en DESIGN.md)
- Palabra-guía: **silencio**. Estética reductiva. Ante la duda, quitar.
- Color: fondo `--bg: #0B0B0B`, texto `--fg: #ECE9E1`. La jerarquía se hace con tamaño/peso/opacidad del mismo blanco, **no** con más colores. Sin degradados. Acento pendiente (se sacará de un fotograma del vídeo de San Leonardo).
- Tipografía: **Hanken Grotesk** (ahora vía Google Fonts; pendiente auto-alojar). Una sola familia para todo.
- Movimiento: scroll-reveal sutil (fade + ~16px hacia arriba), respeta `prefers-reduced-motion`. Nada que llame la atención sobre sí mismo.
- **Anti-slop (NUNCA):** fuentes Inter/Roboto/Arial/Helvetica/Space Grotesk; degradados (en especial morados); tarjetas con sombra en rejilla; estética tipo SaaS; blanco puro `#FFF` o negro puro `#000`; centrarlo todo por defecto.

## Estado actual del sitio
Idioma actual: **inglés**. Secciones, en orden:
1. **Hero** — vídeo de fondo en loop + nombre "Álvaro Ayuso" + rol.
2. **Galería** — fotos en columnas (masonry) que aparecen al hacer scroll.
3. **Work** — mosaico de obras (SaintLeo, Tom Cage, Manta, Early Experiments): casillas con
   fotograma y título en VT323; al pulsar se abre la ficha debajo de la fila (ver abajo).
4. **Projects** — rack de módulos (bloque `.rk-*`), con el solo de free impro como módulo negro («Free Impro Solo»,
   antes Hybrid Percussion Set; enlaza el dossier y el tech rider, que están en `files/`).
4b. **Agenda** — Próximos en pads y Pasados en cinta de cassette (ver abajo).
5. **Media**: mosaico de vídeos con filtro por categorías, prensa y press kit (ver «Vídeos», abajo).
5. **About** — bio en inglés.
6. **Contact** — email + enlaces (YouTube, Instagram, Bandcamp).

## Reglas de contenido
- **Nunca uses la raya (—) como conector dentro de una frase.** Ni «Ayuso — percusionista», ni
  «Percussion — Live Electronics». Punto, coma o dos puntos. Los guiones dentro de una palabra
  compuesta (*self-built*) sí valen. Regla de Álvaro, ago 2026.
- El `<title>` es **solo «Álvaro Ayuso»**. El oficio va en la meta description, no en el título.
- **Vídeos: NO subir archivos de vídeo de actuaciones.** Se **incrustan** desde YouTube con `<iframe>`. En el código hay enlaces "Watch on YouTube" provisionales y comentarios `TODO embed` marcando dónde va cada vídeo cuando Álvaro dé la URL. El único vídeo alojado propio es el del hero.
- **Fotos: optimizar antes de añadir.** Receta: `magick foto.jpg -resize 2000x2000\> -quality 82 salida.jpg`.
- Email de contacto: alvaroayuso00@hotmail.com. (En el dossier hay más datos de contacto, pero en la web va solo el email.)

## Decisiones de estructura (ago 2026)
- **Work se divide en bloques, no en una lista única.** El set híbrido no es una composición: es
  el instrumento con el que Álvaro improvisa, y va bajo *Improvisation*.
- **Nada entra en la web sin vídeo, grabación o fotos que lo respalden.** Se probó un bloque de
  *Encargos* en texto (electrónica para Altin Volaj, cabecera del podcast *Invertebrados*) y se
  retiró: Álvaro prefiere no listar trabajo que no se pueda ver ni oír. Cuando haya material,
  vuelven a entrar. Regla general, ago 2026.
- **Jerarquía:** el rótulo de sección es grande y manda; el título de cada obra va por debajo.
  Lo contrario hacía que las secciones no se distinguieran.
- **La banda sonora del film de Alma Tejada se retira**: la película nunca llegó a publicarse.
- **Proyectos y Colaboraciones se fusionan** en una sola sección, titulada solo **Proyectos**:
  las colaboraciones son proyectos suyos y van al mismo nivel. Hecho.
- **División futura de Proyectos**, cuando haya obra en solitario publicada: dos bloques,
  **«Álvaro Ayuso solo» / «Álvaro Ayuso with friends»** en inglés y **«En solitario» /
  «En compañía»** en español. El inglés NO es traducción del español: cada idioma usa lo que
  le funciona («y amigos» en español suena a concierto benéfico). Idea tomada de
  vanessa-porter.de/projects, que agrupa por formación. **No aplicar hasta que la ficha de
  *Piñas, platos y patches* esté en la web**, o el bloque «solo» quedaría vacío.
- **Orden del menú:** Proyectos, Obra, Agenda, Bio, Media, Contacto. Proyectos primero: es lo
  que se contrata.
- **Los textos en español no son traducción del inglés.** Se reescribieron en ago 2026 para que
  suenen naturales: primera persona, frases cortas, sin calcos («agencia del intérprete»,
  «mi práctica», «en tiempo real» a todas horas). Al añadir texto nuevo, redactar en cada
  idioma, no traducir.

## Fichas de programa (dic 2026)
*Piñas, platos y patches* y *SaintLeo* llevan texto largo (3–4 párrafos), así que no caben en la
rejilla de dos obras por fila: usan la clase **`.project--lead`**, que ocupa las dos columnas con
texto a la izquierda y foto (o vídeo) a la derecha. Los párrafos van dentro de un
`<div class="project-text" data-i18n="…">`, no sueltos: con el subgrid de `.project`, cada párrafo
ocuparía una fila y se desalinearía con la obra de al lado. Claves i18n: `pp.*` (Piñas) y `sl.*`
(SaintLeo), con `.m` para la línea de formación y `.p` para el cuerpo.

## Bio (dic 2026)
Las cuatro versiones (corta y larga, en los dos idiomas) se sustituyeron el 8 dic 2026 por las que
dio Álvaro. Cambios de fondo: ahora se presenta como **percusionista, compositor y artista sonoro**
(antes no decía compositor); aparece la idea de que **su software lee la forma de tocar** para
transformar el sonido en directo (clasificando cada golpe); los programas propios se describen como
proyectos que **construye como un todo**, encargando obras a otros compositores que encajen en el
concepto. Datos nuevos: beca de la **Fundación Coralma** y beca de la **XLII Muestra de Arte Joven
en La Rioja**, y un proyecto nuevo, **¿Coincidencia?**, instalación sonora de máquinas
independientes movidas cada una por una forma distinta de azar. *El silencio de Valvanera* pasa a
**estrenado en noviembre de 2026**, ya no en futuro. Sale de la lista de festivales **À la pièce
Dance Festival (Biel)**.
Los textos van en `index.html` (inglés, en `.bio-short` y `.bio-long`) y en el objeto `BIO_ES` de
`main.js` (español). Los títulos de obra van en `<em>`.

## Agenda (dic 2026, diseño V1)
- Los conciertos **no se escriben en el HTML**: están en la lista `CONCIERTOS` al principio de
  `main.js` (fecha ISO `inicio`, `fin` opcional, `titulo`, `sala` opcional, `ciudad`; textos que
  cambian por idioma como `{ en: '…', es: '…' }`). `pintarAgenda()` los reparte solo: lo que no ha
  pasado va arriba en pads (**Próximos**), lo pasado a la cinta (**Pasados**), agrupado por años.
  Se repinta al cambiar de idioma. El HTML de `#ag-past` es solo respaldo si el JS falla.
- Solo fecha, título, sala y ciudad. Sin línea de rol, sin recuentos, sin enlaces. Lomo liso.
- Letras: VT323 en toda la agenda; los números de los pads en **Jersey 10** (más legible).
- Si solo se sabe el mes, la fecha se escribe `AAAA-MM` y sale como `05.26`. No inventar el día (29 dic 2026).

## Work (dic 2026, diseño O9)
- Cada obra = una casilla `.mz-tile` + una ficha `.mz-pan`, emparejadas por `data-obra`. El
  script del mosaico en `main.js` coloca la ficha tras la última casilla de la fila (4 columnas,
  2 por debajo de 760px) y para el vídeo al cerrarla. Sin JS, las fichas se ven todas abiertas.
- Fotogramas: miniatura `maxresdefault` de YouTube en gris; sin año en la casilla.
- Early Experiments: casilla partida en dos (Carter | Bach, `object-position` para centrar a
  Álvaro) y dos vídeos lado a lado; el de Bach empieza en 1:46 (`data-start="106"`).
- Ficha técnica: «Instrumentation / Instrumentación» (no «Formación») y año solo si se sabe.

## Software (dic 2026, diseño S1)
- Página `#page-software` (enlace en el menú tras Media). Pads de sampler: **un pad por módulo** del banco A.
  Los módulos están en la lista `SOFTWARE` de `main.js`: su posición es su pad (A01, A02...); `null` = pad apagado.
  A01 Classificator (3 devices + patch standalone, 4 guías), A02 Transient Detector. Un device con `etiq` (p. ej. 'MAX')
  no cuenta como device en la pantalla (sale «+ PATCH»); una guía con `para` lo enseña en su etiqueta.
- Al pulsar un pad, la pantalla (VT323) escribe nombre y descripción, y debajo se abren: devices (al pasar el ratón
  o pulsar, el visor enseña su captura), botón de descarga del zip y las guías. Requisitos en `req`.
- Archivos: `software/<modulo>/` con el zip y las guías (`how-to-play.html`, `inside.html`); capturas en
  `images/software/*.webp` (recortadas sin la franja negra de arriba, margen beige igual por los 4 lados).
- Las guías son las HTML de Álvaro tal cual (su fondo propio), con un enlace fijo «← alvaro-ayuso.com» añadido
  tras `<body>` que vuelve a `/#software` (el JS abre esa página si la URL trae `#software`). Se abren con
  `?lang=es|en` según el idioma de la web. Si se regenera una guía, volver a copiarla y añadir el enlace.
- Los zips NO llevan guías (están en la web): devices, LICENSE.txt, Licenses/ y un PDF «Install - <módulo>.pdf».
- El zip se sirve desde la propia web (Netlify). Cambiar a GitHub Releases = cambiar `zip.url`.
- Licencia de lo publicado: CC BY-NC-SA 4.0 (gratis, citar, no vender, compartir igual).

## Menú en móvil (dic 2026)
Por debajo de 600px los enlaces se pliegan tras un botón de tres rayas (`#nav-toggle`) junto al
nombre; EN/ES se queda arriba a la derecha. En ordenador no cambia nada.

Repaso móvil 2 (29 dic 2026): bloque al final de `styles.css`, casi todo en `max-width: 600px`;
`esMovil()` en `main.js` usa el mismo corte. En móvil las fichas con vídeo van título, vídeo y
texto, y Software enseña seis pads.

## Tareas pendientes (roadmap)
- [x] ~~**SaintLeo**: vídeo~~ — incrustado el 8 dic 2026 (YouTube NcjBR7J_BP0).
- [ ] Encargos (fuera de la web por ahora): recuperar material de la electrónica de *Echoes of
      the Past* de Altin Volaj y el enlace del podcast *Invertebrados* cuando se publique. Solo
      entonces vuelven a entrar, y con año.
- [ ] Incrustar los vídeos de YouTube reales (Álvaro dará las URLs) sustituyendo los enlaces "Watch on YouTube". Vídeos conocidos: Manta, Tom Cage, ELEVATOR IMPRO (Marianito), Bulería de cactus (Páramo), SoL Trailer (Tibor), improvisación del set híbrido, directo de gin Joan (Joan Guinjoan).
- [ ] **Descuadres que deja la bio nueva** (8 dic 2026, pendientes de decidir con Álvaro):
      la línea del hero dice «Percussion · Live Electronics · Sound Art» y la meta description
      «percusionista y artista sonoro», sin **compositor**; la Agenda sigue anunciando
      *El silencio de Valvanera* el 20 nov 2026 como si no hubiera pasado (hay que decidir qué se
      hace con los conciertos pasados); y **¿Coincidencia?** no tiene ficha propia en la web.
- [x] ~~Sección **Agenda** editable a mano~~ — hecho el 8 dic 2026 (lista `CONCIERTOS` en `main.js`).
- [x] ~~Separar CSS y JS de `index.html` a `styles.css` y `main.js`~~ — hecho el 27 ago 2026.
- [ ] Auto-alojar Hanken Grotesk (`.woff2` + `@font-face`) en vez de depender de Google Fonts.
- [ ] Extraer **color de acento** de un fotograma del vídeo de San Leonardo.
- [ ] Decidir idioma definitivo (solo ES vs bilingüe ES/EN).
- [x] ~~Corregir "Tibor Novak" → "Tibor Kovács"~~ — hecho el 12 ago 2026 en `index.html` y aquí. Apellido correcto confirmado por Álvaro: **Kovács**.
- [ ] Dividir **Proyectos** en «Álvaro Ayuso solo» / «with friends» (ES: «En solitario» / «En
      compañía»). Ya se puede: la ficha de *Piñas, platos y patches* está publicada (8 dic 2026).
- [x] ~~Confirmar el programa real del recital "Piñas, platos y patches"~~ — texto definitivo
      dado por Álvaro el 8 dic 2026; el de la web es ese, no las notas antiguas.
- [ ] (Opcional) Wordmark SVG del nombre.
- [ ] Comprobar SIEMPRE el sitio en móvil tras cada cambio (responsive, peso del vídeo).
- [x] ~~Migrar de token de GitHub a **claves SSH** y cambiar el remoto de HTTPS a SSH~~ — hecho
      el 4 sep 2026. Remoto nuevo: `git@github.com:alvaroayuso/mi-web.git` (ya no hay ninguna URL
      `https://` en el remoto, y el push no vuelve a pedir token). Clave `ed25519` en
      `~/.ssh/id_ed25519`, con contraseña guardada en el Llavero de macOS, y su pública dada de
      alta en GitHub como "MacBook Alvaro". **La clave privada vive solo en este Mac y no se copia
      a ningún sitio**: en otro ordenador (o si se formatea este) hay que **generar una clave
      nueva** y **añadirla también en GitHub** → Settings → SSH and GPG keys. Para volver atrás:
      `git remote set-url origin https://github.com/alvaroayuso/mi-web.git`.
- [x] ~~Dominio en Porkbun: verificar auto-renew~~ — comprobado el 18 ago 2026. Dominio:
      **alvaro-ayuso.com** (https://alvaro-ayuso.com, ya conectado a Netlify), caduca el 2029-07-01
      y el icono de RENEW sale en verde, o sea **auto-renew activado** (en blanco significaría
      desactivado). Queda solo revisar la tarjeta guardada antes de 2029.

## Flujo de trabajo
Editar → revisar → `git add .` → `git commit -m "mensaje corto y claro"` → `git push`. Netlify republica en ~1 min. No hace falta autenticación en cada push (guardada en el Llavero).

## Direcciones por sección (dic 2026)
- Cada sección tiene su URL: `/`, `/projects`, `/work`, `/agenda`, `/bio`, `/media`, `/software`, `/contact`.
  El menú usa `history.pushState` (`showPage` en `main.js`, lista `PAGINAS`); atrás/adelante funcionan (`popstate`).
- Netlify sirve `index.html` en todas por `_redirects` (reglas `200!`). `index.html` lleva `<base href="/">`
  para que las rutas relativas (images/, software/...) partan siempre de la raíz.
- La antigua `/#software` sigue funcionando. Para añadir una sección: id en `PAGINAS`, título en `TITULOS`,
  línea en `_redirects` y en `sitemap.xml`.

## Vídeos: Media, Piñas y reel (29 dic 2026)
- Los vídeos de Media y de la ficha de Piñas se definen **una sola vez** en `VIDEOS` (`main.js`): autor, título,
  id de YouTube, duración, lugar y año (`m`), categoría (`c`, una sola) y etiquetas de la portada (`e`: estreno, encargo).
- `LISTAS` dice cuáles salen en cada sitio y en qué orden (`media`, `pinas`). `CATEGORIAS` son los pads de Media:
  impro y grupos, obra propia, repertorio contemporáneo. Pocas a propósito (Álvaro, 29 dic).
- **Añadir un vídeo** = una línea en `VIDEOS` y su nombre en `LISTAS`. Ocultos en YouTube se ven; privados, no.
- **Media** (`.md-*`): mosaico de portadas en gris con líneas de pantalla; la casilla pulsada se abre a todo lo ancho
  en su sitio. Entrevista y press kit van en la cabecera. El teaser del solo no sale en Media, solo en su ficha.
- **Piñas** (`.ds-*`): caja de CD (el disco gira con el vídeo abierto) y programa. Al elegir obra se abre el vídeo y el cartel se encoge;
  pulsar el cartel lo cierra.
- **Software**: el campo `video` de un módulo enseña un reel vertical en `#sw-mon`, junto a la pantalla. Lo llevan
  Transient Detector y MidiVideoControl.
- Portada: el texto «Watch the trailer» (`#hero-play`) baja al tráiler y lo arranca.
- Press kit: enlace a la carpeta de Drive (abierta por enlace). Si cambia la bio de la web, cambiar también los Word de esa carpeta.
- Projects va en Estilo 1: ficha en hueso con cabeceras negras. Los colores se invierten con las variables dentro de `.rk-pan`; no poner colores sueltos.
- Al salir de una página o cambiar de vídeo se para el que suena (`pararVideos`).
- Cada proyecto tiene su dirección: `/projects/solo`, `pinas`, `valvanera`, `marianito-rojo`, `tibor-kovacs`,
  `paramo` (objeto `PROYECTOS`; `_redirects` lleva `/projects/*`). `/projects` abre el solo.
