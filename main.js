    // ── AGENDA: la lista de conciertos ──
    // Para añadir un concierto, copia una línea y cambia los datos:
    //   inicio: la fecha, como 'AAAA-MM-DD' (por ejemplo '2027-01-16').
    //           Si solo sabes el mes, 'AAAA-MM' (sale como '05.26', sin día).
    //   fin:    solo si dura varios días; si es un solo día, no lo pongas.
    //   titulo, sala, ciudad: tal como quieres que salgan. Si cambian según el
    //     idioma, escríbelo así: { en: 'premiere', es: 'estreno' }.
    //   sala se puede dejar fuera: entonces sale solo la ciudad.
    // El orden da igual. Mientras no haya pasado (la fecha de fin, si la tiene),
    // sale arriba en Próximos; al día siguiente pasa solo a Pasados, en su año.
    const CONCIERTOS = [
      // 2027
      { inicio: '2027-05-02', titulo: 'El silencio de Valvanera', sala: 'Festival Escenario Vivo', ciudad: 'La Rioja' },
      { inicio: '2027-09-25', titulo: { en: 'Solo · percussion and live electronics', es: 'Solo · percusión y live electronics' }, sala: 'Transplanted Roots Festival', ciudad: 'Basel' },
      // 2026
      { inicio: '2026-11-20', titulo: { en: 'El silencio de Valvanera · premiere', es: 'El silencio de Valvanera · estreno' }, sala: 'La Gota de Leche', ciudad: 'Logroño' },
      { inicio: '2026-10-30', titulo: { en: 'Desmayus · a:primo 50th anniversary gala', es: 'Desmayus · gala del 50 aniversario de a:primo' }, sala: 'PROGR, Aula', ciudad: 'Bern' },
      { inicio: '2026-10-16', titulo: 'Tibor Kovács & Álvaro Ayuso', sala: { en: 'HKB Fine Arts', es: 'HKB Bellas Artes' }, ciudad: 'Bern' },
      { inicio: '2026-08-15', titulo: 'John Cage · Four⁴', sala: 'Les Jardins Musicaux, Antenne de Chasseral', ciudad: 'Chasseral' },
      { inicio: '2026-07-04', fin: '2026-07-05', titulo: 'Madame Bovary', sala: 'Teatre Nacional de Catalunya', ciudad: 'Barcelona' },
      { inicio: '2026-06-25', titulo: 'Piñas, platos y patches', sala: 'Auditorium HKB', ciudad: 'Bern' },
      { inicio: '2026-05', titulo: { en: 'Landwehr Fribourg · 35th Federal Music Festival', es: 'Landwehr Fribourg · 35.º Festival Federal de Música' }, sala: 'Eidgenössisches Musikfest', ciudad: 'Biel' },
      { inicio: '2026-05', titulo: { en: 'Altin Volaj · Echoes of the Past · premiere', es: 'Altin Volaj · Echoes of the Past · estreno' }, sala: 'Grosser Konzertsaal HKB', ciudad: 'Bern' },
      { inicio: '2026-03-03', titulo: 'Marianito Rojo', sala: 'The Troubadour', ciudad: 'London' },
      { inicio: '2026-02-15', titulo: 'Marianito Rojo', sala: 'La Guarida', ciudad: 'Bern' },
      { inicio: '2026-01', titulo: { en: 'Yido Chae · Possessed · premiere', es: 'Yido Chae · Possessed · estreno' }, sala: 'À suivre', ciudad: 'Bern' },
      { inicio: '2026-01-04', titulo: 'Vivace', sala: 'Festival Actual', ciudad: 'Logroño' },
      // 2025
      { inicio: '2025-12-26', titulo: { en: 'PercuRioja · benefit concert for the Spanish Cancer Association', es: 'PercuRioja · concierto benéfico para la Asociación Española Contra el Cáncer' }, sala: 'Centro Ibercaja', ciudad: 'Logroño' },
      { inicio: '2025-11', titulo: 'Orchester Solothurn', sala: 'Konzertsaal Solothurn', ciudad: 'Solothurn' },
      { inicio: '2025-09-04', titulo: { en: 'Desmayus · Berner Beratungstagung', es: 'Desmayus · Berner Beratungstagung' }, sala: 'BFH', ciudad: 'Bern' },
      { inicio: '2025-08-01', titulo: 'Vivace', sala: 'Noches del Mirador', ciudad: 'Albelda' },
      { inicio: '2025-07-25', titulo: 'Vivace', ciudad: 'Camprovín' },
      { inicio: '2025-07-20', titulo: 'Vivace', sala: { en: 'Navarrete Pottery Fair', es: 'Feria de la Alfarería' }, ciudad: 'Navarrete' },
      { inicio: '2025-06', titulo: { en: 'PercuRioja · street percussion', es: 'PercuRioja · percusión en la calle' }, sala: 'Ágora Festival Internacional', ciudad: 'Xàbia' },
      { inicio: '2025-06', titulo: { en: 'Páramo 26005 · live electronics', es: 'Páramo 26005 · live electronics' }, sala: 'Barullo Festival, La Gota de Leche', ciudad: 'Logroño' },
      { inicio: '2025-05', titulo: 'Berner Kammerorchester · Peer Gynt', ciudad: 'Bern' },
      { inicio: '2025-04-20', titulo: 'Vivace', sala: 'Sala Fundición', ciudad: 'Logroño' },
      { inicio: '2025-03', titulo: 'Desmayus', sala: 'Stereo Club', ciudad: 'Bern' },
      { inicio: '2025-01', titulo: { en: 'Entre pulsos y paisajes · solo', es: 'Entre pulsos y paisajes · solo' }, sala: 'Galería La Lonja, Festival Actual', ciudad: 'Logroño' },
      // 2024
      { inicio: '2024-10', titulo: 'Stadtorchester Thun', ciudad: 'Thun' },
      { inicio: '2024-05', titulo: { en: 'Naturstudium · residency with Luis Tabuenca', es: 'Naturstudium · residencia con Luis Tabuenca' }, sala: 'Fabra i Coats', ciudad: 'Barcelona' },
      { inicio: '2024-03', titulo: 'Duo Hyxos · Scelsi, Hyxos', sala: 'Fundació Antoni Tàpies', ciudad: 'Barcelona' },
    ];

    // Reparte CONCIERTOS entre Próximos (pads) y Pasados (cinta por años).
    // Va dentro de try: si algo falla aquí, el resto de la web sigue funcionando
    // y en la agenda se queda la lista de respaldo que hay en el HTML.
    // pintarAgenda() se vuelve a llamar al cambiar de idioma (ver setLang).
    function pintarAgenda() {
      try {
        const up = document.getElementById('ag-up');
        const past = document.getElementById('ag-past');
        if (!up || !past) return;
        const lang = document.documentElement.lang === 'es' ? 'es' : 'en';
        const tx = v => (v && typeof v === 'object') ? (v[lang] || v.en) : (v || '');
        const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
        const d = new Date();
        const hoy = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
        // '2026-07-04' (+ '2026-07-05') -> '04.07.26' o '04–05.07.26'
        function fecha(c) {
          const [y, m, dd] = c.inicio.split('-');
          if (!dd) return m + '.' + y.slice(2);   // solo mes y año
          if (!c.fin || c.fin === c.inicio) return dd + '.' + m + '.' + y.slice(2);
          const [y2, m2, d2] = c.fin.split('-');
          const desde = (m2 === m && y2 === y) ? dd : dd + '.' + m;
          return desde + '–' + d2 + '.' + m2 + '.' + y2.slice(2);
        }
        // Una fecha sin día ('2026-05') se compara solo por mes: pasa a Pasados al acabar el mes.
        const pasado = c => { const f = c.fin || c.inicio; return f < hoy.slice(0, f.length); };
        const orden = (a, b) => a.inicio < b.inicio ? -1 : a.inicio > b.inicio ? 1 : 0;
        const proximos = CONCIERTOS.filter(c => !pasado(c)).sort(orden);
        const pasados = CONCIERTOS.filter(pasado).sort((a, b) => orden(b, a));

        const hdUp = document.getElementById('ag-up-hd');
        if (proximos.length) {
          up.innerHTML = proximos.map(c => {
            const f = fecha(c);
            return '<div class="ag-pad"><div class="ag-big' + (f.length > 8 ? ' ag-big--long' : '') + '">' + f + '</div>' +
              '<div>' + esc(tx(c.titulo)) + '<br><span class="ag-x">' + esc([tx(c.sala), tx(c.ciudad)].filter(Boolean).join(' · ')) + '</span></div></div>';
          }).join('');
          up.hidden = false; if (hdUp) hdUp.hidden = false;
        } else {
          up.hidden = true; if (hdUp) hdUp.hidden = true;
        }

        const tape = past.closest('.ag-tape');
        const hdPast = document.getElementById('ag-past-hd');
        if (pasados.length) {
          let html = '', anio = '';
          pasados.forEach(c => {
            const y = c.inicio.slice(0, 4);
            if (y !== anio) { html += '<span class="ag-yr">' + y + '</span>'; anio = y; }
            html += '<div class="ag-ln"><span class="ag-d">' + fecha(c) + '</span><span class="ag-tx">' +
              esc(tx(c.titulo)) + ' @ ' + esc([tx(c.sala), tx(c.ciudad)].filter(Boolean).join(', ')) + '</span></div>';
          });
          past.innerHTML = html;
        } else {
          if (tape) tape.hidden = true; if (hdPast) hdPast.hidden = true;
        }
      } catch (err) { console.error('Agenda:', err); }
    }
    pintarAgenda();

    // ── Page navigation ──
    const pages = document.querySelectorAll('.page');
    const navLinks = document.querySelectorAll('[data-page]');

    // Cada sección tiene su dirección: /, /projects, /work, /agenda, /bio, /media,
    // /software, /contact. Netlify sirve index.html en todas (ver _redirects).
    const PAGINAS = ['home', 'projects', 'work', 'agenda', 'bio', 'media', 'software', 'contact'];
    const TITULOS = { projects: 'Projects', work: 'Work', agenda: 'Agenda', bio: 'Bio', media: 'Media', software: 'Software', contact: 'Contact' };
    function rutaDe(id) { return id === 'home' ? '/' : '/' + id; }
    // Cada proyecto tiene su enlace: /projects/solo, /projects/pinas... (nombre: data-pr del módulo).
    const PROYECTOS = { solo: 'hybrid', pinas: 'pinas', valvanera: 'valvanera', 'marianito-rojo': 'marianito', 'tibor-kovacs': 'tibor', paramo: 'paramo' };
    function proyectoDeRuta() {
      const m = location.pathname.toLowerCase().match(/^\/projects\/([^/]+)/);
      return m ? PROYECTOS[m[1]] : undefined;
    }
    let abrirProyecto = null;   // la rellena el rack de Projects, más abajo
    function paginaDeRuta() {
      const p = location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
      if (PAGINAS.includes(p)) return p;
      if (p.startsWith('projects/')) return 'projects';  // /projects/solo, /projects/pinas...
      const h = location.hash.replace('#', '');          // enlaces viejos del tipo /#software
      return PAGINAS.includes(h) ? h : 'home';
    }
    function showPage(id, empujar = true) {
      if (!PAGINAS.includes(id)) id = 'home';
      // Al salir de una página se para el vídeo que estuviera sonando en ella.
      if (typeof pararVideos === 'function') document.querySelectorAll('.page.active').forEach(p => { if (p.id !== 'page-' + id) pararVideos(p); });
      if (empujar && location.pathname !== rutaDe(id)) history.pushState({ p: id }, '', rutaDe(id));
      document.title = TITULOS[id] ? TITULOS[id] + ' · Álvaro Ayuso' : 'Álvaro Ayuso';
      const can = document.querySelector('link[rel="canonical"]');
      if (can) can.href = 'https://alvaro-ayuso.com' + rutaDe(id);
      pages.forEach(p => p.classList.remove('active'));
      document.getElementById('page-' + id).classList.add('active');
      window.scrollTo({ top: 0 });
      navLinks.forEach(a => a.classList.toggle('current', a.dataset.page === id));
      paginaActual = id;
      ajustarScrim();
      initReveals();
      // Projects se abre con una ficha ya desplegada: la del enlace o, si no hay, el solo.
      if (id === 'projects' && abrirProyecto) abrirProyecto(proyectoDeRuta());
    }

    // ── Velo sobre el vídeo de fondo ──
    // En la portada arranca claro (se ve el vídeo) y se va oscureciendo al bajar,
    // para que la galería y el teaser se lean bien. En el resto de páginas,
    // siempre oscuro: hay mucho texto.
    const SCRIM_CLARO = 0.42, SCRIM_OSCURO = 0.72;
    let paginaActual = 'home', tick = false;
    function ajustarScrim() {
      // Las fichas de Projects son claras: al pasar por debajo, el menú necesita fondo.
      document.querySelector('nav').classList.toggle('solido', paginaActual === 'projects' && window.scrollY > 60);
      let v = SCRIM_OSCURO;
      if (paginaActual === 'home') {
        const recorrido = window.innerHeight * 0.7;
        const t = Math.min(1, window.scrollY / recorrido);
        v = SCRIM_CLARO + (SCRIM_OSCURO - SCRIM_CLARO) * t;
      }
      document.documentElement.style.setProperty('--scrim', v.toFixed(3));
    }
    window.addEventListener('scroll', () => {
      if (tick) return;
      tick = true;
      requestAnimationFrame(() => { ajustarScrim(); tick = false; });
    }, { passive: true });
    ajustarScrim();

    navLinks.forEach(link => {
      link.addEventListener('click', e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;   // abrir en pestaña nueva
        e.preventDefault();
        showPage(link.dataset.page);
      });
    });

    // ── Menú de tres rayas (solo en móvil; en ordenador el botón no se ve) ──
    const navEl = document.querySelector('nav');
    const navToggle = document.getElementById('nav-toggle');
    if (navEl && navToggle) {
      const abrirMenu = abrir => {
        navEl.classList.toggle('menu-open', abrir);
        navToggle.setAttribute('aria-expanded', abrir ? 'true' : 'false');
      };
      navToggle.addEventListener('click', () => abrirMenu(!navEl.classList.contains('menu-open')));
      // Al elegir una sección, el menú se cierra solo.
      navLinks.forEach(a => a.addEventListener('click', () => abrirMenu(false)));
      document.addEventListener('keydown', e => { if (e.key === 'Escape') abrirMenu(false); });
      // Tocar fuera del menú también lo cierra.
      document.addEventListener('click', e => { if (!navEl.contains(e.target)) abrirMenu(false); });
    }

    // Set initial nav state
    document.querySelector('[data-page="home"]').classList.add('current');

    // ── Scroll reveal ──
    // Regla de seguridad: el texto y los vídeos empiezan invisibles y es el JS
    // quien los muestra, así que si algo falla el contenido desaparece. Por eso
    // hay tres redes: lo que ya está en pantalla se muestra en el acto, el
    // observador se encarga del resto al bajar, y un plazo máximo lo enseña todo
    // aunque el observador no llegue a dispararse.
    let revealObserver;
    function mostrar(el) {
      el.classList.add('visible');
      if (revealObserver) revealObserver.unobserve(el);
    }
    function initReveals() {
      if (revealObserver) revealObserver.disconnect();
      const pendientes = [...document.querySelectorAll('.page.active .reveal:not(.visible)')];

      // 1. Lo que ya cae dentro de la pantalla se muestra sin esperar a nadie.
      const alto = window.innerHeight || 0;
      pendientes.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < alto && r.bottom > 0) mostrar(el);
      });

      // 2. El resto, al ir bajando. threshold 0 en vez de 0.1: con bloques más
      //    altos que la pantalla, pedir un porcentaje retrasaba la aparición.
      if (!('IntersectionObserver' in window)) {
        pendientes.forEach(mostrar);
        return;
      }
      revealObserver = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) mostrar(e.target); });
      }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
      pendientes.forEach(el => {
        if (!el.classList.contains('visible')) revealObserver.observe(el);
      });

      // 3. Red final: pase lo que pase, a los 3 s no queda nada oculto.
      setTimeout(() => {
        document.querySelectorAll('.page.active .reveal:not(.visible)').forEach(mostrar);
      }, 3000);
    }
    initReveals();

    // ── Bio: short / long ──
    const bioToggle = document.getElementById('bio-toggle');
    const bioBody = document.getElementById('bio-body');
    if (bioToggle && bioBody) {
      bioToggle.addEventListener('click', () => {
        const open = bioBody.classList.toggle('long-open');
        const es = document.documentElement.lang === 'es';
        bioToggle.textContent = open
          ? (es ? 'Ver la biografía corta' : 'Show short biography')
          : (es ? 'Leer la biografía completa' : 'Read full biography');
        bioToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (!open) window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // ── Vídeo de fondo ──
    (function () {
      const v = document.getElementById('bg-video');
      if (!v) return;
      const grande = window.matchMedia('(min-width: 901px)').matches;
      const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const con = navigator.connection || {};
      const ahorro = con.saveData;
      // Conexión lenta declarada por el navegador: nos quedamos con el póster.
      const lenta = /(^|-)2g$/.test(con.effectiveType || '');
      if (quieto || ahorro || lenta) return;

      // Un solo archivo para todos: 1280x720, el mismo en móvil y en escritorio.
      // Antes el móvil recibía una versión reducida y se le notaba la calidad.
      // El archivo lleva el índice al principio (faststart), así que empieza a
      // verse enseguida en vez de esperar a bajarse entero.
      const fuente = v.dataset.src;
      if (!fuente) return;

      function cargar() {
        v.src = fuente;
        v.load();
        // En móvil hay que pedir la reproducción a mano: al poner el src por JS
        // después de cargar la página, el autoplay del atributo ya no dispara.
        // Si el navegador la rechaza, se queda el póster y no pasa nada.
        const intento = v.play();
        if (intento && intento.catch) intento.catch(() => {});
      }

      // Antes esto esperaba al evento load, que en móvil no llega hasta que han
      // bajado las 48 fotos de la galería: el vídeo no arrancaba nunca. Ahora
      // entra en cuanto el navegador está desahogado, sin bloquear el pintado.
      if (grande) cargar();
      else if ('requestIdleCallback' in window) requestIdleCallback(cargar, { timeout: 2000 });
      else setTimeout(cargar, 800);

      // Al volver a la pestaña, iOS deja el vídeo parado: se reanuda.
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden && v.src && v.paused) {
          const r = v.play();
          if (r && r.catch) r.catch(() => {});
        }
      });
    })();

    // ── Vídeo: cargar el iframe solo al hacer clic ──
    function initLite(el) {
      if (el.dataset.loaded) return;
      el.dataset.loaded = '1';
      const start = el.dataset.start ? '&start=' + el.dataset.start : '';
      const f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + el.dataset.id + '?autoplay=1&rel=0' + start;
      f.allow = 'accelerometer; autoplay; encrypted-media; picture-in-picture';
      f.allowFullscreen = true;
      f.title = el.getAttribute('aria-label') || 'video';
      el.appendChild(f);
      el.querySelector('.play')?.remove();
    }
    // Quita el vídeo que esté sonando dentro de "raiz" y deja otra vez la miniatura.
    function pararVideos(raiz) {
      raiz.querySelectorAll('.lite[data-loaded]').forEach(el => {
        el.querySelector('iframe')?.remove();
        delete el.dataset.loaded;
        if (!el.querySelector('.play')) {
          const s = document.createElement('span'); s.className = 'play'; el.appendChild(s);
        }
      });
    }
    function prepararLite(el) {
      // si YouTube no tiene miniatura en alta, caer a la estándar
      const probe = new Image();
      probe.onerror = () => {
        el.style.backgroundImage = "url('https://i.ytimg.com/vi/" + el.dataset.id + "/hqdefault.jpg')";
      };
      probe.src = 'https://i.ytimg.com/vi/' + el.dataset.id + '/maxresdefault.jpg';
      el.addEventListener('click', () => initLite(el));
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); initLite(el); }
      });
    }
    document.querySelectorAll('.lite[data-id]').forEach(prepararLite);

    // ── Portada: el botón lleva al tráiler y lo pone en marcha ──
    document.getElementById('hero-play')?.addEventListener('click', () => {
      const caja = document.getElementById('hero-teaser');
      const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      caja.scrollIntoView({ block: 'center', behavior: quieto ? 'auto' : 'smooth' });
      initLite(caja.querySelector('.lite'));
    });

    // ── VÍDEOS (Media y Piñas) ──
    // VIDEOS: cada vídeo se escribe una sola vez. id = lo que va detrás de
    //   youtu.be/. Tiene que estar público u oculto en YouTube: en privado no se ve.
    //   a = autor o grupo, t = título, dur = duración, m = lugar y año,
    //   c = categoría de Media (una sola), e = etiquetas sobre la portada (estreno, encargo).
    // LISTAS: qué vídeos salen en cada sitio y en qué orden.
    const VIDEOS = {
      solo:     { a: 'Álvaro Ayuso', t: 'Free impro solo', id: '-wozCsaUd9M', dur: '16:18', c: 'impro', m: { en: 'Bern, 2025', es: 'Berna, 2025' } },
      tibor:    { a: 'Tibor Kovács & Álvaro Ayuso', t: 'Free impro', id: 'eTMeC6jxtAE', dur: '11:54', c: 'impro', m: { en: 'HKB Fine Arts, Bern, 2026', es: 'HKB Bellas Artes, Berna, 2026' } },
      sol:      { a: 'Tibor Kovács & Álvaro Ayuso', t: { en: 'SoL, trailer', es: 'SoL, tráiler' }, id: 'H9Bu3Gw9veA', dur: '2:06', c: 'impro' },
      elevator: { a: 'Marianito Rojo', t: 'Elevator impro', id: 'UKUt65oGjRo', dur: '5:31', c: 'impro', m: { en: 'With Carmen Llena · Bern, 2026', es: 'Con Carmen Llena · Berna, 2026' } },
      tarara:   { a: 'Marianito Rojo', t: 'La Tarara', id: 'A9iNxaFtjUA', dur: '6:03', c: 'impro', m: { en: 'With Carmen Llena · Bern, 2026', es: 'Con Carmen Llena · Berna, 2026' } },
      buleria:  { a: 'Páramo 26005', t: 'Bulería de cactus', id: 'YxMCWcnsU-4', dur: '19:16', c: 'impro', m: { en: 'With Adrián Fuentes and Juls Ruiz', es: 'Con Adrián Fuentes y Juls Ruiz' } },
      x47b:     { a: 'Páramo 26005', t: 'X-47B (UCAV Experimental)', id: 'ql12GepwXGM', dur: '16:19', c: 'impro', m: { en: 'With Adrián Fuentes and Juls Ruiz', es: 'Con Adrián Fuentes y Juls Ruiz' } },
      saintleo: { a: 'Álvaro Ayuso', t: 'SaintLeo', id: 'NcjBR7J_BP0', dur: '8:14', c: 'propia', e: ['estreno'], m: { en: 'Piñas, platos y patches · Bern, 2026', es: 'Piñas, platos y patches · Berna, 2026' } },
      tomcage:  { a: 'Álvaro Ayuso', t: 'Tom Cage', id: 'hVBeSFSkjwE', dur: '5:50', c: 'propia', m: { en: 'Bern, 2025', es: 'Berna, 2025' } },
      manta:    { a: 'Álvaro Ayuso', t: 'Manta', id: '155Bl-2jvdI', dur: '5:27', c: 'propia', m: { en: 'Bern, 2025', es: 'Berna, 2025' } },
      primari:  { a: 'María Amor', t: 'So primari', id: 'y0yyNYaonoc', dur: '12:52', c: 'rep', e: ['encargo', 'estreno'], m: { en: 'Piñas, platos y patches · Bern, 2026', es: 'Piñas, platos y patches · Berna, 2026' } },
      tonades:  { a: 'Lluís Pérez Villegas', t: 'Tonades de fang', id: 'IYi3-OeJvFE', dur: '10:00', c: 'rep', e: ['encargo', 'estreno'], m: { en: 'Piñas, platos y patches · Bern, 2026', es: 'Piñas, platos y patches · Berna, 2026' } },
      zottel:   { a: 'Tibor Kovács', t: 'Zottel', id: 'krqsPUpksU0', dur: '4:29', c: 'rep', e: ['encargo', 'estreno'], m: { en: 'Piñas, platos y patches · Bern, 2026', es: 'Piñas, platos y patches · Berna, 2026' } },
      losen:    { a: 'Gary Berger', t: '31 mal lösen', id: 'uVQBb2PuSRA', dur: '9:21', c: 'rep', m: { en: 'Piñas, platos y patches · Bern, 2026', es: 'Piñas, platos y patches · Berna, 2026' } },
      chae:     { a: 'Yido Chae', t: 'Possessed (and they came all at once)', id: 'gWSaYeWoHqw', dur: '12:30', c: 'rep', e: ['estreno'], m: { en: 'Festival À suivre, HKB Auditorium, Bern, 2026', es: 'Festival À suivre, HKB Auditorium, Berna, 2026' } },
      lizee:    { a: 'Nicole Lizée', t: 'White Label Experiment', id: 'l7gCF2yeK_8', dur: '14:13', c: 'rep', m: { en: 'HKB Percussion, Bern', es: 'HKB Percussion, Berna' } },
      lippe:    { a: 'Cort Lippe', t: 'Duo for Cajón and Computer', id: '5wlV4x4biBU', dur: '9:37', c: 'rep', m: { en: 'Bern, 2025', es: 'Berna, 2025' } },
      manoury:  { a: 'Philippe Manoury', t: 'Le livre des claviers IV', id: 'lN92e2GRi54', dur: '8:25', c: 'rep', m: { en: 'Bern, 2025', es: 'Berna, 2025' } },
      wuorinen: { a: 'Charles Wuorinen', t: 'Janissary Music I', id: '0mbYYtP2RNo', dur: '5:55', c: 'rep', m: 'ESMUC, Barcelona, 2024' },
      guinjoan: { a: 'ESMUC', t: { en: 'Joan Guinjoan Composition Prize', es: 'Premio de Composición Joan Guinjoan' }, id: 'Eek16OJAyn4', start: 522, c: 'rep', e: ['estreno'], m: { en: "With the ensemble · L'Auditori, Barcelona, 2024", es: "Con el ensemble · L'Auditori, Barcelona, 2024" } },
    };
    const LISTAS = {
      pinas: ['primari', 'tonades', 'losen', 'zottel', 'saintleo'],
      media: ['solo', 'saintleo', 'tonades', 'elevator', 'tibor', 'primari', 'tomcage', 'lizee', 'buleria', 'chae', 'manta', 'zottel', 'tarara', 'losen', 'lippe', 'sol', 'manoury', 'x47b', 'wuorinen', 'guinjoan'],
    };
    const CATEGORIAS = [   // los pads de Media, en orden
      ['todo', { en: 'All', es: 'Todo' }],
      ['impro', { en: 'Improv and groups', es: 'Impro y grupos' }],
      ['propia', { en: 'Own music', es: 'Obra propia' }],
      ['rep', { en: 'Contemporary repertoire', es: 'Repertorio contemporáneo' }],
    ];
    const ETIQUETAS = { estreno: { en: 'Premiere', es: 'Estreno' }, encargo: { en: 'Commission', es: 'Encargo' } };
    const vlTx = v => (v && typeof v === 'object') ? v[document.documentElement.lang === 'es' ? 'es' : 'en'] : (v || '');
    // Pone un vídeo de VIDEOS en un reproductor y lo arranca.
    function vlPoner(el, k) {
      const v = VIDEOS[k];
      pararVideos(el.parentNode);
      el.dataset.id = v.id;
      if (v.start) el.dataset.start = v.start; else delete el.dataset.start;
      el.style.backgroundImage = "url('https://i.ytimg.com/vi/" + v.id + "/maxresdefault.jpg')";
      el.setAttribute('aria-label', 'Play: ' + v.a + ' · ' + vlTx(v.t));
      initLite(el);
    }

    // Piñas: cartel y programa. dsOn = obra abierta (null = cerrada).
    const ds = document.querySelector('.ds'), dsLite = ds.querySelector('.lite');
    let dsOn = null;
    ds.querySelector('.ds-l').innerHTML = '<p class="vl-h"><span></span><span>--/05</span></p>' + LISTAS.pinas.map((k, i) => {
      const v = VIDEOS[k];
      return '<button class="vl-b" type="button" data-v="' + k + '" aria-pressed="false"><i>0' + (i + 1) + '</i><span class="vl-n"><small>' + v.a + '</small><b>' + vlTx(v.t) + '</b></span><span class="vl-d">' + v.dur + '</span></button>';
    }).join('') + '<p class="vl-nota"></p>';
    function dsAbrir(k) {
      dsOn = k;
      ds.classList.toggle('on', !!k);
      ds.querySelectorAll('.vl-b').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === k));
      ds.querySelector('.vl-h span + span').textContent = (k ? '0' + (LISTAS.pinas.indexOf(k) + 1) : '--') + '/05';
      if (k) vlPoner(dsLite, k); else pararVideos(ds);
    }
    prepararLite(dsLite);
    ds.querySelector('.ds-l').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) dsAbrir(b.dataset.v); });
    ds.querySelector('.ds-f').addEventListener('click', () => dsAbrir(dsOn ? null : LISTAS.pinas[0]));

    // Media: mosaico. La casilla que se pulsa se abre a todo lo ancho en su sitio.
    const mdGrid = document.getElementById('md-grid'), mdCats = document.getElementById('md-cats');
    let mdCat = 'todo', mdOn = null;
    mdCats.innerHTML = CATEGORIAS.map(([id]) => '<button class="md-c" type="button" data-c="' + id + '"><i></i><small></small><b></b></button>').join('');
    mdGrid.innerHTML = LISTAS.media.map((k, i) => {
      const v = VIDEOS[k];
      return '<button class="md-t" type="button" data-k="' + k + '"><span class="md-im"><img src="https://i.ytimg.com/vi/' + v.id + '/maxresdefault.jpg" alt="" loading="lazy"><i>' + String(i + 1).padStart(2, '0') + '</i><em></em>' + (v.dur ? '<u>' + v.dur + '</u>' : '') + '</span><b></b><small>' + v.a + '</small></button>';
    }).join('');
    const mdPan = document.createElement('div');
    mdPan.className = 'md-pan';
    mdPan.innerHTML = '<div class="video-wrap"><div class="lite" role="button" tabindex="0"><span class="play"></span></div></div><div class="md-scr"><div class="md-info" aria-live="polite"></div><button class="md-x" type="button"></button></div>';
    prepararLite(mdPan.querySelector('.lite'));
    const mdEt = v => (v.e || []).map(x => '<span>' + vlTx(ETIQUETAS[x]) + '</span>').join('');
    // Solo cambia textos y qué se ve: así el vídeo que suena no se corta al cambiar de idioma.
    function pintarListas() {
      ds.querySelector('.vl-h span').textContent = vlTx({ en: 'Programme', es: 'Programa' });
      ds.querySelector('.vl-nota').textContent = vlTx({ en: 'Programme of the premiere. It may vary.', es: 'Programa del estreno. Puede variar.' });
      mdCats.querySelectorAll('.md-c').forEach((b, i) => {
        const [id, n] = CATEGORIAS[i];
        b.setAttribute('aria-pressed', id === mdCat);
        b.querySelector('b').textContent = vlTx(n);
        b.querySelector('small').textContent = String(LISTAS.media.filter(k => id === 'todo' || VIDEOS[k].c === id).length).padStart(2, '0');
      });
      mdGrid.querySelectorAll('.md-t').forEach(t => {
        const v = VIDEOS[t.dataset.k];
        t.hidden = t.dataset.k === mdOn || !(mdCat === 'todo' || v.c === mdCat);
        t.querySelector('b').textContent = vlTx(v.t);
        t.querySelector('em').innerHTML = mdEt(v);
      });
      if (mdOn) {
        const v = VIDEOS[mdOn];
        mdPan.querySelector('.md-info').innerHTML = '<div class="md-tt">' + vlTx(v.t) + '</div><div>' + v.a + '</div><div class="dim">' + vlTx(v.m) + '</div><div class="dim">' + (v.dur || '') + '</div>' + (v.e ? '<div class="md-et">' + mdEt(v) + '</div>' : '');
        mdPan.querySelector('.md-x').textContent = vlTx({ en: '> close', es: '> cerrar' });
      }
    }
    function mdAbrir(k) {
      pararVideos(mdPan);
      mdOn = k;
      if (k) mdGrid.insertBefore(mdPan, mdGrid.querySelector('[data-k="' + k + '"]')); else mdPan.remove();
      pintarListas();
      if (!k) return;
      vlPoner(mdPan.querySelector('.lite'), k);
      const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: mdPan.getBoundingClientRect().top + scrollY - 84, behavior: quieto ? 'auto' : 'smooth' });
    }
    mdGrid.addEventListener('click', e => {
      const t = e.target.closest('.md-t'); if (t) return mdAbrir(t.dataset.k);
      if (e.target.closest('.md-x')) { const k = mdOn; mdAbrir(null); mdGrid.querySelector('[data-k="' + k + '"]').focus({ preventScroll: true }); }
    });
    mdCats.addEventListener('click', e => {
      const b = e.target.closest('[data-c]'); if (!b) return;
      mdCat = b.dataset.c;
      if (mdOn && mdCat !== 'todo' && VIDEOS[mdOn].c !== mdCat) mdAbrir(null); else pintarListas();
    });
    pintarListas();

    // Mismo corte que los arreglos de móvil de styles.css.
    function esMovil() { return window.matchMedia('(max-width: 600px)').matches; }

    // ── WORK: mosaico de obras ──
    // Al pulsar una casilla se abre su ficha justo debajo de su fila (después de
    // la última casilla de esa fila). Volver a pulsarla la cierra. Al cerrar una
    // ficha se quita el vídeo de YouTube que estuviera sonando.
    try {
      (function () {
        const g = document.getElementById('mz');
        if (!g) return;
        const tiles = [...g.querySelectorAll('.mz-tile')];
        const fichas = {};
        g.querySelectorAll('.mz-pan').forEach(p => { fichas[p.dataset.obra] = p; });
        g.classList.add('js'); // a partir de aquí las fichas cerradas se ocultan
        let abierta = null;

        function cerrar() {
          if (!abierta) return;
          const p = fichas[abierta.dataset.obra];
          p.classList.remove('open');
          pararVideos(p);
          abierta.setAttribute('aria-pressed', 'false');
          abierta = null;
        }
        function colocar() {
          const p = fichas[abierta.dataset.obra];
          const cols = getComputedStyle(g).gridTemplateColumns.split(' ').length;
          const i = tiles.indexOf(abierta);
          const ultima = tiles[Math.min(tiles.length - 1, Math.floor(i / cols) * cols + cols - 1)];
          if (ultima.nextElementSibling !== p) ultima.after(p);
        }
        tiles.forEach(t => t.addEventListener('click', () => {
          const era = abierta === t;
          const antes = t.getBoundingClientRect().top;
          cerrar();
          if (!era && fichas[t.dataset.obra]) {
            abierta = t;
            t.setAttribute('aria-pressed', 'true');
            colocar();
            fichas[t.dataset.obra].classList.add('open');
          }
          // En móvil, si se cierra una ficha que estaba más arriba, la página
          // subiría de golpe: se compensa para que la casilla no se mueva del dedo.
          if (esMovil()) window.scrollBy(0, t.getBoundingClientRect().top - antes);
        }));
        // Si cambia el ancho (4 ↔ 2 columnas), la ficha abierta se recoloca.
        window.addEventListener('resize', () => { if (abierta) colocar(); });
      })();
    } catch (err) { console.error('Work:', err); }

    // ── PROJECTS: rack de módulos ──
    // RK_CABLES dice qué cables se dibujan:
    //   hybrid: los proyectos a los que llega el solo de free impro (cable continuo).
    //   link:   dos proyectos unidos con cable de puntos.
    // Al pulsar un módulo se abre su ficha debajo y se escriben, letra a letra,
    // el título y los datos (lo que lleva data-tw). Volver a pulsarlo la cierra
    // y para el vídeo que estuviera sonando.
    const RK_CABLES = {
      hybrid: ['pinas', 'marianito', 'tibor', 'paramo'],
      link: ['pinas', 'valvanera'],
    };
    try {
      (function () {
        const rk = document.getElementById('rk');
        if (!rk) return;
        const inner = rk.querySelector('.rk-inner');
        const rail = rk.querySelector('.rk-rail');
        const cab = rk.querySelector('.rk-cab');
        const mods = [...rk.querySelectorAll('.rk-mo')];
        const fichas = {};
        rk.querySelectorAll('.rk-pan').forEach(p => { fichas[p.dataset.pr] = p; });
        rk.classList.add('js'); // a partir de aquí las fichas cerradas se ocultan
        let abierto = null, timer = null, escribiendo = null;

        function punto(sel) {
          const e = rail.querySelector(sel);
          if (!e) return null;
          const R = inner.getBoundingClientRect(), r = e.getBoundingClientRect();
          if (!r.width) return null;
          return [r.left + r.width / 2 - R.left, r.top + r.height / 2 - R.top];
        }
        function cable(a, b, cls) {
          const sag = Math.min(92, 36 + Math.abs(b[0] - a[0]) * 0.11);
          const d = 'M' + a[0] + ' ' + a[1] + ' C' + a[0] + ' ' + (a[1] + sag) + ' ' + b[0] + ' ' + (b[1] + sag) + ' ' + b[0] + ' ' + b[1];
          return '<path class="sh" d="' + d + '"/><path class="c ' + cls + '" d="' + d + '"/>';
        }
        function dibujar() {
          const cur = abierto ? abierto.dataset.pr : null;
          const n = RK_CABLES.hybrid.length;
          let h = '';
          // El proyecto más cercano sale del jack de la derecha: así no se cruzan.
          RK_CABLES.hybrid.forEach((id, i) => {
            const a = punto('[data-pr="hybrid"] [data-j="o' + (n - 1 - i) + '"]');
            const b = punto('[data-pr="' + id + '"] [data-j="in"]');
            if (a && b) h += cable(a, b, cur ? (cur === id || cur === 'hybrid' ? 'on' : 'off') : '');
          });
          const [l1, l2] = RK_CABLES.link;
          const a = punto('[data-pr="' + l1 + '"] [data-j="lk"]'), b = punto('[data-pr="' + l2 + '"] [data-j="in"]');
          if (a && b) h += cable(a, b, 'lk ' + (cur ? (cur === l1 || cur === l2 ? 'on' : 'off') : ''));
          cab.innerHTML = h;
        }
        // Se redibuja al cambiar de tamaño, al mostrarse la página y tras el fundido de entrada.
        const roRack = new ResizeObserver(dibujar);
        roRack.observe(inner);
        rk.addEventListener('transitionend', e => { if (e.target === rk) dibujar(); });

        // Termina la escritura en curso dejando cada texto entero.
        function acabar() {
          clearTimeout(timer);
          if (!escribiendo) return;
          const { p, els, html, lang } = escribiendo;
          const mismoIdioma = document.documentElement.lang === lang;
          els.forEach((e, i) => {
            // si se cambió de idioma, los textos traducibles ya los puso setLang
            if (mismoIdioma || !e.hasAttribute('data-i18n')) e.innerHTML = html[i];
            e.classList.remove('rk-cur'); e.style.minHeight = '';
          });
          p.classList.remove('rk-typing');
          p.querySelector('.rk-media').style.opacity = '';
          escribiendo = null;
        }
        function escribir(p) {
          if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
          const els = [...p.querySelectorAll('[data-tw]')];
          const html = els.map(e => e.innerHTML), txt = els.map(e => e.textContent);
          const lang = document.documentElement.lang;
          escribiendo = { p, els, html, lang };
          els.forEach(e => { e.textContent = ''; e.style.minHeight = '1.2em'; });
          const media = p.querySelector('.rk-media');
          media.style.opacity = '0';
          setTimeout(() => { media.style.opacity = ''; }, 250);
          p.classList.add('rk-typing');
          let i = 0, c = 0;
          (function paso() {
            if (document.documentElement.lang !== lang) return acabar();
            if (i >= els.length) return acabar();
            const e = els[i];
            e.classList.add('rk-cur');
            e.textContent = txt[i].slice(0, ++c);
            if (c >= txt[i].length) { e.innerHTML = html[i]; e.classList.remove('rk-cur'); e.style.minHeight = ''; i++; c = 0; }
            timer = setTimeout(paso, 16);
          })();
        }
        function cerrar() {
          acabar();
          if (!abierto) return;
          const p = fichas[abierto.dataset.pr];
          p.classList.remove('open');
          pararVideos(p);
          abierto.setAttribute('aria-pressed', 'false');
          abierto = null;
        }
        abrirProyecto = pr => {
          if (!pr && abierto) return;
          const m = mods.find(x => x.dataset.pr === (pr || 'hybrid'));
          if (!m || m === abierto) return;
          cerrar();
          abierto = m;
          m.setAttribute('aria-pressed', 'true');
          fichas[m.dataset.pr].classList.add('open');
          dibujar();
          const caja = rk.querySelector('.rk-scroll');   // en móvil, que se vea el módulo abierto
          caja.scrollLeft = m.offsetLeft - 20;
        };
        mods.forEach(m => m.addEventListener('click', () => {
          const era = abierto === m;
          cerrar();
          if (!era && fichas[m.dataset.pr]) {
            abierto = m;
            m.setAttribute('aria-pressed', 'true');
            fichas[m.dataset.pr].classList.add('open');
            escribir(fichas[m.dataset.pr]);
            // La barra de direcciones enseña el enlace de este proyecto, para copiarlo.
            const nombre = Object.keys(PROYECTOS).find(k => PROYECTOS[k] === m.dataset.pr);
            history.replaceState({ p: 'projects' }, '', '/projects/' + nombre);
            // En móvil la ficha queda casi fuera de la pantalla: se acerca sola,
            // dejando a la vista la parte de abajo del rack.
            if (esMovil()) {
              const y = fichas[m.dataset.pr].getBoundingClientRect().top - window.innerHeight * 0.36;
              const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
              if (y > 0) window.scrollBy({ top: y, behavior: quieto ? 'auto' : 'smooth' });
            }
          }
          dibujar();
        }));
        dibujar();
      })();
    } catch (err) { console.error('Projects:', err); }


    // ── Software (diseño S1, dic 2026) ──
    // Cada módulo es un pad del banco A. Su sitio en la lista es su pad: el
    // primero es A01, el segundo A02... Un hueco (null) deja el pad apagado.
    // A01 Classificator, A02 Transient Detector, A03 MidiVideoControl.
    // Para añadir un módulo: rellenar su hueco con el mismo formato que
    // Transient Detector. Textos que cambian por idioma: { en: '…', es: '…' }.
    const SOFTWARE = [
      {
        nombre: 'Classificator',
        linea: { en: 'A hit classifier you train yourself. Record examples of each sound (a drumhead, a can, the table) and it learns to tell them apart by their timbre. Then you decide what each one does: play MIDI notes, or generate an envelope, a movement you can map to anything you like.',
                 es: 'Un clasificador de golpes que entrenas tú. Grabas ejemplos de cada sonido (un parche, una lata, la mesa) y aprende a distinguirlos por su timbre. Luego decides qué hace cada uno: tocar notas MIDI o generar una envolvente, un movimiento que puedes mapear a lo que quieras.' },
        zip: { url: 'software/classificator/Classificator-v1.0.zip', nombre: 'Classificator v1.0', peso: '17.9 MB' },
        devices: [
          { nombre: 'DK Escucha', tipo: { en: 'Audio effect', es: 'Efecto de audio' }, img: 'images/software/dk-escucha.webp' },
          { nombre: 'DK Notas', tipo: { en: 'MIDI effect', es: 'Efecto MIDI' }, img: 'images/software/dk-notas.webp' },
          { nombre: 'DK Mapper', tipo: { en: 'Audio effect', es: 'Efecto de audio' }, img: 'images/software/dk-mapper.webp' },
          { nombre: 'Classificator', etiq: 'MAX', tipo: { en: 'Max patch standalone', es: 'Max patch standalone' }, img: 'images/software/classificator-standalone.webp' }
        ],
        guias: [
          { titulo: { en: 'How to play', es: 'Cómo tocar' }, para: 'M4L', url: 'software/classificator/how-to-play-m4l.html' },
          { titulo: { en: 'Inside', es: 'Por dentro' }, para: 'M4L', url: 'software/classificator/inside-m4l.html' },
          { titulo: { en: 'How to play', es: 'Cómo tocar' }, para: 'STANDALONE', url: 'software/classificator/how-to-play-standalone.html' },
          { titulo: { en: 'Inside', es: 'Por dentro' }, para: 'STANDALONE', url: 'software/classificator/inside-standalone.html' }
        ],
        req: {
          en: ['Devices: Ableton Live 12 with Max for Live. Nothing else to install: frozen, for Mac and Windows', 'Standalone: Max 9 (free to use) with FluCoMa, Data Knot and HIRT from the Package Manager', 'Free · CC BY-NC-SA 4.0', 'Built on Data Knot by Rodrigo Constanzo. Includes code from Data Knot, FluCoMa and HIRT (BSD 3-Clause)'],
          es: ['Devices: Ableton Live 12 con Max for Live. No hay que instalar nada más: van congelados, para Mac y Windows', 'Standalone: Max 9 (gratis para usar) con FluCoMa, Data Knot y HIRT del Package Manager', 'Gratis · CC BY-NC-SA 4.0', 'Hecho sobre Data Knot de Rodrigo Constanzo. Incluye código de Data Knot, FluCoMa y HIRT (BSD de 3 cláusulas)']
        }
      },
      {
        nombre: 'Transient Detector',
        linea: { en: 'Turns anything you hit into a trigger. Transient Listen recognises transients: the hits, those sudden peaks of volume that stand out from everything else the microphone hears. Transient Note plays one MIDI note for each, always the same or changing from one hit to the next.',
                 es: 'Convierte cualquier cosa que golpees en un disparador. Transient Listen reconoce los transitorios: los golpes, esos picos de volumen repentinos que destacan sobre todo lo demás que oye el micro. Transient Note toca una nota MIDI con cada uno, siempre la misma o cambiando de un golpe a otro.' },
        // El zip se sirve desde la propia web. Si algún día se mueve a GitHub
        // Releases, basta con cambiar esta dirección.
        video: { id: 'gUu8PAAoxTU', pie: { en: 'Both modules playing: every hit fires a clip.', es: 'Los dos módulos tocando: cada golpe lanza un clip.' } },
        zip: { url: 'software/transient-detector/Transient-Detector-v1.0.zip', nombre: 'Transient Detector v1.0', peso: '420 KB' },
        devices: [
          { nombre: 'Transient Listen', tipo: { en: 'Audio effect', es: 'Efecto de audio' }, img: 'images/software/transient-listen.webp' },
          { nombre: 'Transient Note', tipo: { en: 'MIDI effect', es: 'Efecto MIDI' }, img: 'images/software/transient-note.webp' }
        ],
        guias: [
          { titulo: { en: 'How to play', es: 'Cómo tocar' }, url: 'software/transient-detector/how-to-play.html' },
          { titulo: { en: 'Inside', es: 'Por dentro' }, url: 'software/transient-detector/inside.html' }
        ],
        req: {
          en: ['Ableton Live 12 with Max for Live', 'Nothing else to install: frozen, for Mac and Windows', 'Free · CC BY-NC-SA 4.0', 'Includes code from Data Knot and FluCoMa (BSD 3-Clause)'],
          es: ['Ableton Live 12 con Max for Live', 'No hay que instalar nada más: van congelados, para Mac y Windows', 'Gratis · CC BY-NC-SA 4.0', 'Incluye código de Data Knot y FluCoMa (BSD de 3 cláusulas)']
        }
      },
      {
        nombre: 'MidiVideoControl',
        pad: ['MidiVideo', 'Control'],   // nombre partido en el pad, que no cabe en una línea
        linea: { en: 'Control your videos with MIDI. Every note fires a clip or an image.',
                 es: 'Controla tus vídeos con MIDI. Cada nota lanza un clip o una imagen.' },
        video: { id: 'gUu8PAAoxTU', pie: { en: 'Both modules playing: every hit fires a clip.', es: 'Los dos módulos tocando: cada golpe lanza un clip.' } },
        zip: { url: 'software/midivideocontrol/MidiVideoControl-v1.0.zip', nombre: 'MidiVideoControl v1.0', peso: '100 KB' },
        devices: [
          { nombre: 'MidiVideoControl', tipo: { en: 'MIDI effect', es: 'Efecto MIDI' }, img: 'images/software/midivideocontrol.webp' }
        ],
        guias: [
          { titulo: { en: 'How to play', es: 'Cómo tocar' }, url: 'software/midivideocontrol/how-to-play.html' }
        ],
        req: { en: [], es: [] }
      }
    ];
    const SW_PADS = 8;
    let swSel = null, swView = 0, swTw = null;
    function swLang() { return document.documentElement.lang === 'es' ? 'es' : 'en'; }
    function swEsc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]); }
    function swEscribir(lineas) {
      const el = document.getElementById('sw-scr'); if (!el) return;
      clearInterval(swTw);
      const out = lineas.map(() => '');
      // En móvil todo va en una columna: se reserva el alto del texto entero para
      // que lo de debajo no se vaya moviendo mientras se escribe.
      el.style.minHeight = '';
      if (esMovil()) {
        el.innerHTML = lineas.map(l => `<div>${swEsc(l.t)}</div>`).join('');
        el.style.minHeight = el.offsetHeight + 'px';
      }
      let li = 0, ci = 0;
      const pinta = () => { el.innerHTML = out.map((l, i) => `<div class="${lineas[i].d ? 'dim' : ''}">${swEsc(l)}${i === li && li < lineas.length ? '<span class="sw-cur"></span>' : ''}</div>`).join(''); };
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { lineas.forEach((l, i) => out[i] = l.t); li = lineas.length; pinta(); return; }
      swTw = setInterval(() => {
        if (li >= lineas.length) { clearInterval(swTw); pinta(); return; }
        const t = lineas[li].t; out[li] = t.slice(0, ++ci);
        if (ci >= t.length) { li++; ci = 0; }
        pinta();
      }, 16);
    }
    function swPantalla(animar) {
      const lang = swLang(), m = swSel !== null ? SOFTWARE[swSel] : null;
      const n = SOFTWARE.filter(Boolean).length;
      const lineas = m
        ? [{ t: m.nombre.toUpperCase() },
           { t: (() => { const n = m.devices.filter(d => !d.etiq).length, g = m.guias.length; return `${n} ${lang === 'es' ? (n === 1 ? 'DISPOSITIVO MAX FOR LIVE' : 'DISPOSITIVOS MAX FOR LIVE') : (n === 1 ? 'MAX FOR LIVE DEVICE' : 'MAX FOR LIVE DEVICES')}${m.devices.some(d => d.etiq) ? ' + PATCH' : ''} · ${g} ${lang === 'es' ? (g === 1 ? 'GUÍA' : 'GUÍAS') : (g === 1 ? 'GUIDE' : 'GUIDES')}`; })(), d: 1 },
           { t: '' },
           { t: m.linea[lang].toUpperCase() }]
        : [{ t: 'SOFTWARE  A' }, { t: lang === 'es' ? `${n} ${n === 1 ? 'MÓDULO' : 'MÓDULOS'} · GRATIS` : `${n} ${n === 1 ? 'MODULE' : 'MODULES'} · FREE`, d: 1 }, { t: '' }, { t: lang === 'es' ? '> PULSA UN PAD' : '> PRESS A PAD' }];
      if (animar) swEscribir(lineas);
      else { clearInterval(swTw); const el = document.getElementById('sw-scr'); if (el) el.style.minHeight = ''; if (el) el.innerHTML = lineas.map(l => `<div class="${l.d ? 'dim' : ''}">${swEsc(l.t)}</div>`).join(''); }
    }
    function swVer(i) {
      const m = SOFTWARE[swSel]; if (!m) return;
      swView = i; const d = m.devices[i], lang = swLang();
      const img = document.getElementById('sw-img'); if (!img) return;
      img.src = d.img; img.alt = d.nombre;
      document.getElementById('sw-c1').textContent = d.nombre;
      document.getElementById('sw-c2').textContent = d.tipo[lang];
      document.querySelectorAll('#sw-in [data-dev]').forEach(b => b.classList.toggle('on', +b.dataset.dev === i));
    }
    function pintarSoftware() {
      try {
        const pads = document.getElementById('sw-pads'), dentro = document.getElementById('sw-in');
        if (!pads || !dentro) return;
        const lang = swLang();
        let html = '';
        for (let i = 0; i < SW_PADS; i++) {
          const m = SOFTWARE[i], num = 'A0' + (i + 1);
          html += m
            ? `<button class="sw-pad" type="button" aria-pressed="${swSel === i}" data-sw="${i}"><i></i><small>${num}</small><b>${m.pad ? m.pad.map(swEsc).join('<br>') : swEsc(m.nombre)}</b></button>`
            : `<div class="sw-pad off" aria-hidden="true"><i></i><small>${num}</small></div>`;
        }
        pads.innerHTML = html;
        pads.querySelectorAll('[data-sw]').forEach(b => b.addEventListener('click', () => {
          const i = +b.dataset.sw;
          swSel = swSel === i ? null : i; swView = 0;
          const v = document.getElementById('sw-vel');
          if (v) { v.style.transition = 'none'; v.style.width = '0'; requestAnimationFrame(() => { v.style.transition = ''; v.style.width = swSel !== null ? (60 + Math.random() * 40) + '%' : '0'; }); }
          pintarSoftware(); swPantalla(true);
          const p = pads.querySelector(`[data-sw="${i}"]`); if (p) p.focus();
        }));
        const m = swSel !== null ? SOFTWARE[swSel] : null;
        // Monitor junto a la pantalla: el reel del módulo. Solo se rehace si cambia el vídeo, para no cortarlo.
        const mon = document.getElementById('sw-mon'), rid = m && m.video ? m.video.id : '';
        if ((mon.dataset.id || '') !== rid) {
          mon.dataset.id = rid; mon.hidden = !rid;
          mon.innerHTML = rid ? `<div class="lite" data-id="${rid}" role="button" tabindex="0" aria-label="Play: ${swEsc(m.video.pie[lang])}" style="background-image:url('https://i.ytimg.com/vi/${rid}/maxresdefault.jpg')"><span class="play"></span></div>` : '';
          mon.querySelectorAll('.lite').forEach(prepararLite);
        }
        if (!m) { dentro.innerHTML = ''; return; }
        const T = lang === 'es'
          ? { dev: 'DEVICES', dl: 'DESCARGAR', gu: 'GUÍAS', guia: 'GUÍA' }
          : { dev: 'DEVICES', dl: 'DOWNLOAD', gu: 'GUIDES', guia: 'GUIDE' };
        dentro.innerHTML = `<div class="sw-in"><div class="sw-a">
          <p class="sw-tt">${T.dev}</p>
          <div class="sw-sub">${m.devices.map((d, i) => `<button class="sw-sp" type="button" data-dev="${i}"><small>${d.etiq || 'M4L'}</small><b>${swEsc(d.nombre)}</b><small>${swEsc(d.tipo[lang])}</small></button>`).join('')}</div>
        </div>
        <div class="sw-b">
          <div class="sw-sub"><a class="sw-sp dl" href="${m.zip.url}" download><b>&gt; ${T.dl} ZIP</b><small>${swEsc(m.zip.nombre)} · ${m.zip.peso}</small></a></div>
          <p class="sw-tt">${T.gu}</p>
          <div class="sw-sub">${m.guias.map(g => `<a class="sw-sp g" href="${g.url}?lang=${lang}"><small>${T.guia}${g.para ? ' · ' + g.para : ''}</small><b>${swEsc(g.titulo[lang])}</b><small>ES / EN · PDF</small></a>`).join('')}</div>
        </div>
        <div class="sw-view"><figure><div class="sw-frame"><img id="sw-img" alt="" loading="lazy"></div><figcaption><span id="sw-c1"></span><span id="sw-c2"></span></figcaption></figure></div></div>`;
        dentro.querySelectorAll('[data-dev]').forEach(b => {
          const i = +b.dataset.dev;
          b.addEventListener('mouseenter', () => swVer(i));
          b.addEventListener('focus', () => swVer(i));
          b.addEventListener('click', () => swVer(i));
        });
        swVer(swView);
      } catch (err) { console.error('Software:', err); }
    }
    pintarSoftware(); swPantalla(false);

    // ── Idioma: inglés por defecto, español opcional ──
    const ES = {
  "label.work": "Obra",
  "sw.intro": "Devices de Max for Live y patches de Max, gratis. Hechos por Álvaro Ayuso y con guías en español e inglés.",
  "ag.up": "Próximos",
  "ag.past": "Pasados",
  "wk.f": "Instrumentación",
  "wk.y": "Año",
  "sl.f": "percusión, live electronics y vídeo",
  "w1.f": "tom, pedal y controlador MIDI",
  "w2.f": "vibráfono y live electronics",
  "w3.f": "percusión y cinta",
  "w3.c2": "Bach · Sarabanda y Doble BWV 1002",
  "nav.work": "Obra",
  "nav.projects": "Proyectos",
  "nav.agenda": "Agenda",
  "nav.media": "Media",
  "nav.contact": "Contacto",
  "hero.role": "Percusión<span class='sep-rol'> · </span>Composición<span class='sep-rol'> · </span>Live electronics<span class='sep-rol'> · </span>Arte sonoro",
  "hero.play": "Ver el tráiler",
  "md.ser": "> Entrevista, Cadena SER",
  "md.kit": "> Press kit (Google Drive)",
  "rk.hy.v1": "Teaser · 1 min",
  "rk.hy.v2": "Improvisación completa · 16 min",
  "rk.dur": "Duración",
  "rk.pp.dur": "unos 55 min",
  "rk.ti.v1": "Free impro · HKB Bellas Artes, Berna, 2026",
  "label.projects": "Proyectos",
  "label.agenda": "Agenda",
  "label.bio": "Bio",
  "label.contact": "Contacto",
  "label.comp": "Composiciones",
  "label.impro": "Improvisación",
  "sl.h": "SaintLeo",
  "sl.m": "Para percusión, live electronics y vídeo (2026)",
  "sl.p": "<p>SaintLeo es San Leonardo, mi pueblo, y esta pieza es una carta de amor a él. No quería describirlo. Quería poner al público en el lugar desde el que yo lo pienso: los recuerdos de familia, los ratos de fiesta, la calma del monte. Y también lo que pesa: una nostalgia extraña por unos años que no viví, y la tristeza de ver pasar el tiempo desde lejos, de no estar allí mientras la gente se va y las cosas cambian.</p><p>En San Leonardo, en unos minutos andando, pasas del monte casi intacto a un taller o a los restos de una fábrica, y el móvil sigue en el bolsillo todo el rato. La pieza junta esos paisajes sonoros, de épocas distintas, en un mismo espacio.</p><p>Más que un collage, es un retrato subjetivo: el de un lugar donde tiempos distintos conviven sin anularse.</p>",
  "w1.h": "Tom Cage",
  "w1.p": "Pieza para tom, pedal y controlador MIDI, a partir de las ideas de Cage sobre la indeterminación y el margen de decisión del intérprete. El sistema electrónico introduce una imprevisibilidad controlada: quien toca puede alterar la estructura y el rumbo de la pieza sobre la marcha.",
  "w2.h": "Manta",
  "w2.p": "Para vibráfono y live electronics, a partir de <em>Mantra</em> de Stockhausen, donde los dos pianos pasan por modulación en anillo. Traslado ese procedimiento al vibráfono: la modulación reordena su espectro y, con él, todo el color armónico del instrumento.",
  "w3.h": "Primeros experimentos",
  "w3.p": "Vengo de la percusión clásica, así que mis primeras pruebas con la electrónica fueron de soporte fijo, sobre repertorio que ya tocaba: una pista para <em>Figment V</em> de Elliott Carter que subraya sus modulaciones métricas, y otra sobre la Sarabanda y su Doble de la Partita n.º 1 para violín solo de Bach, donde la danza y su doble suenan a la vez y se responden (a partir del 1:46).",
  "i1.h": "Free impro con percusión y live electronics",
  "i1.p": "<p>Percusión, instrumentos MIDI y live electronics en una improvisación libre en la que mi forma de tocar condiciona cómo reacciona el software que construyo, que transforma el sonido en tiempo real.</p><p>Me formé como percusionista en música clásica y contemporánea. Esa formación sigue en el centro de lo que hago, solo que ahora llega más lejos: la técnica de todos esos años es también la manera de darle información a la máquina. En un mismo set caben patrones rítmicos marcados, texturas lentas y puro ruido.</p><p>Todo cabe en una mesa, y si la sala tiene instrumentos propios, también puedo tocarlos.</p>",
  "pp.h": "Piñas, platos y patches",
  "pp.m": "Recital de percusión, live electronics y vídeo",
  "pp.p": "<p>Un recital que va de las piñas y los platos de cerámica a la síntesis digital, con percusión, live electronics y vídeo.</p><p>El punto de partida fue una pregunta. Leyendo sobre la historia del techno, me encontré con una de las ideas que lo sostenían: convertir en sonido las fábricas cerradas y las naves abandonadas del Detroit postindustrial. ¿Cómo sonaría el paisaje sonoro de la humanidad, escuchado a través de su relación con la tecnología?</p><p>El recital avanza por cuatro etapas. Empieza en la época nómada, cuando se vivía de lo que ofrecía el entorno y apenas se transformaba. Sigue con la artesanía, cuando el ser humano empieza a dar forma a la materia con sus manos. Después llega la primera industria, con máquinas que ya funcionan solas pero cuyo mecanismo todavía se ve. Por último, la era digital, donde un gesto mínimo genera casi cualquier sonido.</p><p>Las obras no se tocan por separado: cada una desemboca en la siguiente mediante transiciones, unas sonoras y otras en vídeo, y el recital se escucha como una sola pieza. Una quinta obra lo cierra, reuniendo el material de las cuatro anteriores con vídeos grabados en mi pueblo. No es una crítica a la tecnología ni una mirada nostálgica: esos paisajes no se sustituyen unos a otros. Siguen sonando a la vez.</p>",
  "p1.h": "Marianito Rojo",
  "p1.p": "Trompeta, voz y percusión, y los dos con live electronics. Carmen Llena y yo improvisamos libremente y también partimos de material escrito, como nuestra versión de <em>La Tarara</em>, una canción popular española. Venimos de la música contemporánea, la improvisación y el jazz. La electrónica estira los instrumentos acústicos y les cambia el sonido mientras tocamos.",
  "p2.h": "Páramo 26005",
  "p2.p": "Colectivo de creación sonora que fundé junto a Adrián Fuentes y Juls Ruiz. Toco, participo en la escritura de las piezas y me ocupo de cómo suenan y de cómo entran en ellas los live electronics.",
  "p3.h": "Tibor Kovács y Álvaro Ayuso",
  "p3.p": "Dúo de improvisación libre: mi set híbrido de percusión y electrónica frente al sistema modular de Tibor. Solemos movernos hacia texturas lentas y atmosféricas, cerca del drone. De ahí salió también <em>SoL</em>, una performance de sonido, luz e imagen distorsionada.",
  "rk.solo": "Solo",
  "rk.duo": "Dúo",
  "rk.col": "Colectivo",
  "rk.hy.m": "Solo · 20 a 50 min",
  "rk.prem": "Estreno",
  "rk.prog": "Programa",
  "rk.with": "Con",
  "rk.pp.prem": "HKB, Berna, junio de 2026",
  "rk.va.m": "Concierto-performance · historia y oficios de La Rioja",
  "rk.va.p": "<p>El silencio de Valvanera es un concierto de una hora en el que cuento la historia de La Rioja con percusión, electrónica en directo y vídeo. Empieza en la prehistoria y llega hasta hoy, pasando de una época a otra sin parar.</p><p>Además de la marimba, en el escenario hay muchas otras cosas que también suenan: piedras, sarmientos, botellas, copas, un tambor. Detrás se proyecta durante todo el concierto un vídeo hecho con imágenes de La Rioja.</p><p>Vengo de la música contemporánea, pero este concierto lo he pensado para cualquiera, sepa o no de música. Por eso no busco lo raro por lo raro: cada escena intenta sonar a su época, para que el público la reconozca sin que haga falta explicarla.</p>",
  "rk.ma.m": "Dúo · trompeta, percusión y live electronics",
  "rk.ma.w": "Carmen Llena, trompeta",
  "rk.ti.m": "Dúo · percusión y síntesis modular",
  "rk.ti.w": "Tibor Kovács, síntesis modular",
  "rk.pa.m": "Colectivo · partituras abiertas",
  "rk.bc": "&gt; ESCUCHAR EN BANDCAMP",
  "bio.more": "Leer la biografía completa",
  "cap.garyberger": "Gary Berger, 31 mal lösen · Piñas, platos y patches",
  "cap.marianito-1": "Marianito Rojo en el Troubadour, Londres",
  "cap.marianito-2": "Marianito Rojo en el Troubadour, Londres",
  "cap.marianito-3": "Marianito Rojo en el Troubadour, Londres",
  "cap.marianito-5": "Marianito Rojo en el Troubadour, Londres",
  "cap.saintleo": "SaintLeo · Piñas, platos y patches",
  "cap.solo-5": "Naturstudium, residencia con Luis Tabuenca, Fabra i Coats, Barcelona",
  "cap.so-primari": "María Amor, So primari · Piñas, platos y patches",
  "cap.Feller-4": "Cort Lippe, Duo for Cajón and Computer",
  "cap.shlomowitz": "Matthew Shlomowitz, Popular Contexts 8",
  "cap.solo-7": "Entre pulsos y paisajes en La Lonja, Logroño",
  "cap.Feller-5": "Tom Cage"
};
    const BIO_ES = {
      "bio.short": "<p>Álvaro Ayuso (Logroño, 2000) es percusionista, compositor y artista sonoro afincado en Berna (Suiza). Toca percusión con live electronics y con software que construye él mismo, que lee su forma de tocar y transforma el sonido en directo. Le interesa el sonido casi a nivel físico: cómo se genera y qué puede modificarse desde dentro. Su trabajo llega también a la instalación, con circuitos y dispositivos propios.</p><p>Crea también conciertos que construye como un todo: escribe música, encarga obras a otros compositores y, a veces, fabrica los instrumentos. <em>Piñas, platos y patches</em> va de las piñas y los platos de cerámica a la síntesis digital. <em>El silencio de Valvanera</em> cuenta en una hora la historia de La Rioja, su tierra.</p><p>Improvisa en solitario, en el dúo Marianito Rojo con la trompetista Carmen Llena y en otro dúo con el compositor Tibor Kovács, que toca síntesis modular. Es cofundador de Páramo 26005, un colectivo que trabaja con partituras abiertas.</p><p>Ha estrenado obras de Altin Volaj, María Amor, Tibor Kovács, Lluís Pérez Villegas y Yido Chae, y ha colaborado con el grupo Frames Percussion y con compositores como Magnus Lindberg, Matthew Shlomowitz y Gary Berger. Ha tocado en el Festival Actual (Logroño), Les Jardins Musicaux (Cernier), el Teatre Nacional de Catalunya (Barcelona) y el Troubadour (Londres).</p><p>Se formó en la ESMUC de Barcelona con Miquel Bernat y cursó el Máster en Interpretación de Percusión en la Hochschule der Künste Bern, donde realiza ahora un segundo máster en Contemporary Arts Practice. Ha recibido las becas de las fundaciones Albert Hänggi y Coralma, la Beca Inicia del Ayuntamiento de Logroño y una beca de la XLII Muestra de Arte Joven en La Rioja.</p>",
      "bio.long": "<p>Álvaro Ayuso (Logroño, 2000) es percusionista, compositor y artista sonoro afincado en Berna. Su trabajo parte de la percusión acústica y se extiende hacia los live electronics y la instalación, combinando herramientas digitales, circuitos y dispositivos que construye él mismo como si fueran un único instrumento. Le interesa el sonido casi a nivel físico: cómo se genera, qué ocurre dentro de él, qué puede modificarse desde dentro y cómo su software puede leer la propia forma de tocar para transformarlo en directo, por ejemplo clasificando cada golpe para que cada sonido provoque una respuesta distinta. Pero la materia sola no le basta, y crea además proyectos que construye como un todo, apoyados en objetos construidos y en vídeo para que la pieza, además de sonar, cuente algo.</p><p>Para ellos escribe la música, encarga obras a otros compositores que encajen en el concepto y a veces fabrica sus propios instrumentos. <em>Piñas, platos y patches</em> recorre distintas formas de relación entre el ser humano y la tecnología, de las piñas y las cáscaras de bellota a la síntesis digital, con obras comisionadas para el proyecto y una suya, <em>SaintLeo</em>, para percusión, live electronics y vídeo. En esa misma línea estrenó en noviembre de 2026 <em>El silencio de Valvanera</em>, un concierto-performance sobre la historia y los oficios de La Rioja, para el que recibió la Beca Inicia del Ayuntamiento de Logroño. Ahora desarrolla <em>¿Coincidencia?</em>, una instalación sonora de máquinas independientes, cada una movida por una forma distinta de azar, con una beca de la XLII Muestra de Arte Joven en La Rioja.</p><p>Ha colaborado con el grupo Frames Percussion (Barcelona) y con compositores como Magnus Lindberg, Matthew Shlomowitz, Gary Berger y Luis Tabuenca. Ha estrenado obras de Altin Volaj, María Amor, Tibor Kovács, Lluís Pérez Villegas y Yido Chae, y ha participado como intérprete del ensemble en dos ediciones del Premio Internacional de Composición Joan Guinjoan. Escribe también la electrónica de piezas de otros compositores, como <em>Echoes of the Past</em> de Altin Volaj, y la música de cabecera del podcast <em>Invertebrados</em>.</p><p>La improvisación libre ocupa buena parte de su trabajo: con la trompetista Carmen Llena forma el dúo Marianito Rojo, y con el compositor Tibor Kovács un dúo de percusión híbrida y síntesis modular que se mueve hacia texturas lentas, cercanas al drone. Es cofundador de Páramo 26005, colectivo que trabaja con partituras abiertas, y forma parte del colectivo de percusión Percu-Rioja. Desarrolla además Desmayus, un proyecto personal de live looping en el que se cruzan el techno, el hip-hop y el flamenco, y es percusionista de Vivace, grupo de música tradicional riojana.</p><p>Ha tocado en festivales y eventos como el Festival Actual, el Festival Barullo y Nos Vamos de Pira (Logroño), el Festival Ágora Internacional de Percusión (Jávea), la Kolumbianische Nacht de Forum3 y la 4ª Berner Beratungstagung de la BFH (Berna) o Les Jardins Musicaux (Cernier); y en espacios como el Palau de la Música Catalana, el Teatre Nacional de Catalunya y la Fundació Antoni Tàpies (Barcelona), la Galería de Arte La Lonja (Logroño), La Guarida (Berna) o el Troubadour (Londres).</p><p>Se formó en la Escola Superior de Música de Catalunya (ESMUC) con Miquel Bernat y cursó el Máster en Interpretación de Percusión en la Hochschule der Künste Bern (HKB) con Brian Archinal; actualmente realiza un segundo máster en Contemporary Arts Practice en la misma institución, especializándose en artes sonoras. Es miembro de PAKT Bern, la red de nueva música de la ciudad, y beneficiario de las becas de la Fundación Albert Hänggi y de la Fundación Coralma.</p>"
    };
    const EN = {}, BIO_EN = {};
    document.querySelectorAll('[data-i18n]').forEach(el => EN[el.dataset.i18n] = el.innerHTML);
    document.querySelectorAll('[data-i18n-html]').forEach(el => BIO_EN[el.dataset.i18nHtml] = el.innerHTML);
    document.querySelectorAll('[data-i18n-cap]').forEach(el => EN[el.dataset.i18nCap] = el.querySelector('figcaption').textContent);

    function setLang(l) {
      const dic = l === 'es' ? ES : EN;
      const bio = l === 'es' ? BIO_ES : BIO_EN;
      document.documentElement.lang = l;
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const v = dic[el.dataset.i18n]; if (v !== undefined) el.innerHTML = v;
      });
      document.querySelectorAll('[data-i18n-html]').forEach(el => {
        const v = bio[el.dataset.i18nHtml]; if (v !== undefined) el.innerHTML = v;
      });
      document.querySelectorAll('[data-i18n-cap]').forEach(el => {
        const v = dic[el.dataset.i18nCap]; if (v === undefined) return;
        el.querySelector('figcaption').textContent = v;
        el.querySelector('img').alt = v;
      });
      const b = document.getElementById('bio-body');
      if (b && bioToggle) {
        const abierta = b.classList.contains('long-open');
        bioToggle.textContent = l === 'es'
          ? (abierta ? 'Ver la biografía corta' : 'Leer la biografía completa')
          : (abierta ? 'Show short biography' : 'Read full biography');
      }
      // El título se queda igual en los dos idiomas: solo el nombre.
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', l === 'es'
        ? 'Percusionista, compositor y artista sonoro afincado en Berna. Percusión acústica, live electronics e instrumentos de creación propia, en escena y en instalación.'
        : 'Percussionist, composer and sound artist based in Bern. Acoustic percussion, live electronics and self-built instruments, on stage and in installation.');
      pintarAgenda(); pintarListas();
      pintarSoftware(); swPantalla(false);
      document.querySelectorAll('[data-lang-opt]').forEach(sp =>
        sp.classList.toggle('on', sp.dataset.langOpt === l));
      try { localStorage.setItem('lang', l); } catch (e) {}
    }

    const sw = document.getElementById('lang-switch');
    if (sw) sw.addEventListener('click', () =>
      setLang(document.documentElement.lang === 'es' ? 'en' : 'es'));
    let inicial = 'en';
    try { if (localStorage.getItem('lang') === 'es') inicial = 'es'; } catch (e) {}
    setLang(inicial);

    // Abrir la sección que pide la dirección (/software, o la antigua /#software).
    { const p0 = paginaDeRuta(); history.replaceState({ p: p0 }, '', proyectoDeRuta() ? location.pathname : rutaDe(p0)); if (p0 !== 'home') showPage(p0, false); }
    window.addEventListener('popstate', () => showPage(paginaDeRuta(), false));

