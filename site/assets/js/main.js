/* Estudio Umbral · interacción progresiva. Sin dependencias.
   Todo el contenido funciona sin este archivo; aquí solo se mejora. */
(() => {
  'use strict';

  const root = document.documentElement;
  root.classList.add('js');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = window.matchMedia('(min-width: 1024px)');

  const header = document.querySelector('[data-header]');
  const hero = document.querySelector('[data-hero]');
  // Las escenas con movimiento solo existen con JS y sin preferencia de movimiento reducido
  const syncMotion = () => root.classList.toggle('motion', !reducedMotion.matches);
  syncMotion();

  /* ---------- Menú móvil ---------- */
  const toggle = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-nav]');
  if (toggle && nav) {
    const focusables = () => [toggle, ...nav.querySelectorAll('a')];
    const setOpen = (open, { returnFocus = true } = {}) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.querySelector('.menu-toggle__label').textContent = open ? 'Cerrar' : 'Menú';
      nav.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);
      if (open) {
        nav.querySelector('a')?.focus({ preventScroll: true });
      } else if (returnFocus) {
        toggle.focus({ preventScroll: true });
      }
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', (e) => {
      if (e.target.closest('a') && nav.classList.contains('is-open')) setOpen(false, { returnFocus: false });
    });
    document.addEventListener('keydown', (e) => {
      if (!nav.classList.contains('is-open')) return;
      if (e.key === 'Escape') { setOpen(false); return; }
      if (e.key === 'Tab') {
        const items = focusables();
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    // Si se agranda la ventana con el menú abierto, se cierra sin mover el foco
    window.matchMedia('(min-width: 900px)').addEventListener('change', (mq) => {
      if (mq.matches && nav.classList.contains('is-open')) setOpen(false, { returnFocus: false });
    });
  }

  /* ---------- Revelados al entrar en pantalla ---------- */
  const revealables = document.querySelectorAll('[data-reveal]');
  if (!reducedMotion.matches && 'IntersectionObserver' in window) {
    // Escalonado dentro de cada grupo de hermanos
    revealables.forEach((el) => {
      if (el.dataset.reveal === '') {
        const siblings = [...el.parentElement.children].filter((c) => c.hasAttribute('data-reveal'));
        el.style.setProperty('--reveal-delay', `${siblings.indexOf(el) * 90}ms`);
      }
    });
    const revealIO = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
    revealables.forEach((el) => revealIO.observe(el));
    document.querySelectorAll('[data-ledger]').forEach((el) => revealIO.observe(el));
  } else {
    revealables.forEach((el) => el.classList.add('is-in'));
    document.querySelectorAll('[data-ledger]').forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- Manifiesto a contraluz: palabras envueltas (el texto no cambia) ---------- */
  const lit = document.querySelector('[data-lit]');
  let words = [];
  if (lit) {
    const walker = document.createTreeWalker(lit, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    textNodes.forEach((node) => {
      const frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
        const span = document.createElement('span');
        span.className = 'w';
        span.textContent = part;
        frag.appendChild(span);
      });
      node.replaceWith(frag);
    });
    words = [...lit.querySelectorAll('.w')];
  }

  /* ---------- Escenas ligadas al scroll ----------
     No se intercepta ni se suaviza el scroll: solo se lee la posición y se
     escriben variables CSS (--p de 0 a 1) y clases de estado, una vez por frame. */
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  // Progreso de una escena fija: 0 cuando su tope llega arriba, 1 cuando termina el pin
  const pinProgress = (el) => {
    const r = el.getBoundingClientRect();
    const range = r.height - innerHeight;
    return range > 1 ? clamp01(-r.top / range) : (r.top <= 0 ? 1 : 0);
  };
  const method = document.querySelector('[data-scene="method"]');
  const steps = method ? [...method.querySelectorAll('.step')] : [];
  const railLabels = method ? [...method.querySelectorAll('.method__rail-labels li')] : [];
  const threshold = document.querySelector('[data-scene="threshold"]');
  const parallax = [...document.querySelectorAll('[data-parallax]')];

  let lastY = scrollY;
  let lastStep = -1;
  let litCount = -1;
  let ticking = false;

  const resetScenes = () => {
    [hero, method, threshold].forEach((el) => el?.style.removeProperty('--p'));
    parallax.forEach((el) => el.style.removeProperty('--py'));
    steps.forEach((s) => s.classList.remove('is-active', 'is-past'));
    railLabels.forEach((l) => l.classList.remove('is-active'));
    words.forEach((w) => w.classList.remove('is-lit'));
    hero?.classList.remove('is-crossing');
    lastStep = -1; litCount = -1;
  };

  const update = () => {
    ticking = false;
    const y = scrollY;
    const motion = root.classList.contains('motion');
    let heroP = 0;

    if (motion && hero) {
      heroP = pinProgress(hero);
      hero.style.setProperty('--p', heroP.toFixed(4));
      hero.classList.toggle('is-crossing', heroP > 0.28);
    }

    if (motion && method) {
      const p = pinProgress(method);
      method.style.setProperty('--p', p.toFixed(4));
      const idx = Math.min(steps.length - 1, Math.floor(p * steps.length * 0.999));
      if (idx !== lastStep) {
        steps.forEach((s, i) => {
          s.classList.toggle('is-active', i === idx);
          s.classList.toggle('is-past', i < idx);
        });
        railLabels.forEach((l, i) => l.classList.toggle('is-active', i <= idx));
        lastStep = idx;
      }
    }

    if (motion && threshold) {
      const p = pinProgress(threshold);
      // Curva suave: la abertura se acelera al final, como una puerta que cede
      // smoothstep sobre el 80 % del pin; el último tramo deja leer y actuar con la abertura quieta
      const t = clamp01(p / 0.8);
      const eased = t * t * (3 - 2 * t);
      threshold.style.setProperty('--p', eased.toFixed(4));
    }

    if (motion && words.length) {
      const r = lit.getBoundingClientRect();
      const start = innerHeight * 0.88;
      const t = clamp01((start - r.top) / (start - innerHeight * 0.38 + r.height));
      const n = Math.round(t * words.length);
      if (n !== litCount) {
        words.forEach((w, i) => w.classList.toggle('is-lit', i < n));
        litCount = n;
      }
    }

    if (motion) {
      parallax.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const t = clamp01((innerHeight - r.top) / (innerHeight + r.height));
        el.style.setProperty('--py', `${((0.5 - t) * 10).toFixed(2)}%`);
      });
    }

    // Cabecera: transparente sobre la escena inicial, sólida cuando entra la luz;
    // se retira al bajar y vuelve al subir
    if (header && hero) {
      const heroBottom = hero.getBoundingClientRect().bottom;
      const solid = (motion && heroP > 0.8) || heroBottom <= header.offsetHeight + 1;
      header.classList.toggle('is-solid', solid);
      const delta = y - lastY;
      const menuOpen = document.body.classList.contains('menu-open');
      if (!menuOpen && Math.abs(delta) > 6) {
        header.classList.toggle('is-hidden', delta > 0 && y > innerHeight * 0.6);
      }
      if (y < 40) header.classList.remove('is-hidden');
    }
    lastY = y;
  };

  const requestUpdate = () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  };
  addEventListener('scroll', requestUpdate, { passive: true });
  addEventListener('resize', requestUpdate);
  reducedMotion.addEventListener('change', () => {
    syncMotion();
    if (!root.classList.contains('motion')) resetScenes();
    requestUpdate();
  });
  update();

  // Teclado: si el foco entra en el hero mientras la escena ya avanzó, se vuelve al inicio
  hero?.addEventListener('focusin', () => {
    if (!hero.classList.contains('is-crossing')) return;
    // Tras el desplazamiento automático del foco, se vuelve al inicio de la escena
    requestAnimationFrame(() => scrollTo({ top: hero.getBoundingClientRect().top + scrollY, behavior: 'instant' }));
  });

  /* ---------- Hero: video como mejora progresiva (escritorio) ---------- */
  const heroMedia = hero?.querySelector('.hero__media');
  const poster = hero?.querySelector('.hero__poster');
  const saveData = navigator.connection?.saveData === true;
  let videoStarted = false;

  const startHeroVideo = () => {
    if (videoStarted || !heroMedia || !poster) return;
    if (!desktop.matches || reducedMotion.matches || saveData) return;
    videoStarted = true;

    const video = document.createElement('video');
    video.className = 'hero__video';
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.setAttribute('aria-hidden', 'true');
    video.setAttribute('tabindex', '-1');
    video.poster = poster.currentSrc || poster.src;
    // Un solo formato se descarga: el navegador elige el primero que soporta
    [['assets/media/hero-umbral-luz-1440.webm', 'video/webm'],
     ['assets/media/hero-umbral-luz-1440.mp4', 'video/mp4']].forEach(([src, type]) => {
      const s = document.createElement('source');
      s.src = src; s.type = type;
      video.appendChild(s);
    });

    const fail = () => video.remove(); // El poster queda como experiencia completa
    video.addEventListener('error', fail, true);
    video.addEventListener('playing', () => {
      const show = () => video.classList.add('is-playing');
      if ('requestVideoFrameCallback' in video) video.requestVideoFrameCallback(show);
      else show();
    }, { once: true });
    // Al terminar conserva el último fotograma: sin loop
    heroMedia.appendChild(video);
    const p = video.play();
    if (p && typeof p.catch === 'function') p.catch(fail);
  };

  if (hero && 'IntersectionObserver' in window) {
    const kickoff = () => {
      const heroIO = new IntersectionObserver(([entry], obs) => {
        if (entry.isIntersecting) { startHeroVideo(); if (videoStarted) obs.disconnect(); }
      }, { threshold: 0.4 });
      // Se observa el escenario (100svh), no el contenedor de la escena, que mide 2,6 pantallas
      const target = hero.querySelector('.hero__stage') || hero;
      heroIO.observe(target);
      desktop.addEventListener('change', () => { if (desktop.matches) heroIO.observe(target); });
    };
    // Prioriza poster, fuentes y LCP antes de pedir el video
    if (document.readyState === 'complete') setTimeout(kickoff, 250);
    else window.addEventListener('load', () => setTimeout(kickoff, 250), { once: true });
  }

  /* ---------- Prácticas: «Consultar sobre esta área» preselecciona el área ---------- */
  const areaSelect = document.getElementById('f-area');
  document.querySelectorAll('[data-area]').forEach((link) => {
    link.addEventListener('click', () => {
      if (!areaSelect) return;
      const match = [...areaSelect.options].find((o) => o.value === link.dataset.area);
      if (match) areaSelect.value = match.value;
    });
  });

  /* ---------- Formulario de contacto: validación accesible + mailto ---------- */
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;

  form.noValidate = true;
  const status = form.querySelector('[data-form-status]');
  const counter = form.querySelector('[data-counter]');
  const message = form.querySelector('#f-message');
  const copyBtn = form.querySelector('[data-copy]');
  const copyResult = form.querySelector('[data-copy-result]');
  const recipient = form.dataset.recipient;
  let lastBody = '';

  const messages = {
    'f-name': (el) => (el.validity.valueMissing ? 'Indicá tu nombre y apellido.'
      : el.validity.tooShort ? 'El nombre parece incompleto.' : ''),
    'f-email': (el) => (el.validity.valueMissing ? 'Indicá un correo para poder responderte.'
      : el.validity.typeMismatch ? 'Revisá el formato del correo (por ejemplo, nombre@empresa.com).' : ''),
    'f-phone': (el) => (el.validity.patternMismatch ? 'Usá solo números, espacios y los signos + ( ) -.' : ''),
    'f-message': (el) => (el.validity.valueMissing ? 'Contanos brevemente tu consulta.'
      : el.validity.tooShort ? `Agregá un poco más de contexto (mínimo ${el.minLength} caracteres).` : ''),
    'f-consent': (el) => (el.validity.valueMissing ? 'Necesitamos tu conformidad con el aviso de privacidad para responderte.' : ''),
  };

  const validateField = (el) => {
    const getMsg = messages[el.id];
    if (!getMsg) return true;
    if (el.value && el.type !== 'checkbox') el.value = el.value.replace(/^\s+/, '');
    const msg = getMsg(el);
    const out = form.querySelector(`[data-error-for="${el.id}"]`);
    if (out) out.textContent = msg;
    if (msg) el.setAttribute('aria-invalid', 'true');
    else el.removeAttribute('aria-invalid');
    return !msg;
  };

  // Valida al salir del campo; corrige en vivo solo si ya estaba marcado
  form.addEventListener('focusout', (e) => {
    if (e.target.matches('input, textarea') && (e.target.value || e.target.hasAttribute('aria-invalid'))) validateField(e.target);
  });
  form.addEventListener('input', (e) => {
    if (e.target.hasAttribute('aria-invalid')) validateField(e.target);
  });
  form.addEventListener('change', (e) => {
    if (e.target.type === 'checkbox') validateField(e.target);
  });

  if (counter && message) {
    const update = () => { counter.textContent = `${message.value.length}/${message.maxLength}`; };
    message.addEventListener('input', update);
    update();
  }

  const clean = (v) => String(v || '').trim().replace(/\s+\n/g, '\n');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = [...form.querySelectorAll('input, textarea')];
    const invalid = fields.filter((el) => !validateField(el));
    if (invalid.length) {
      invalid[0].focus();
      return;
    }
    const data = new FormData(form);
    const area = clean(data.get('area'));
    const subject = `Consulta desde la web · ${area}`;
    lastBody = [
      `Nombre: ${clean(data.get('nombre'))}`,
      `Correo: ${clean(data.get('correo'))}`,
      data.get('telefono') ? `Teléfono: ${clean(data.get('telefono'))}` : null,
      `Área: ${area}`,
      '',
      clean(data.get('consulta')),
      '',
      '— Conformidad con el aviso de privacidad: sí',
    ].filter((l) => l !== null).join('\n');

    const href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lastBody)}`;
    window.location.href = href;

    if (status) {
      status.hidden = false;
      if (copyResult) copyResult.textContent = '';
      status.setAttribute('tabindex', '-1');
      status.focus({ preventScroll: false });
    }
  });

  copyBtn?.addEventListener('click', async () => {
    if (!lastBody) return;
    try {
      await navigator.clipboard.writeText(lastBody);
      copyResult.textContent = 'Texto copiado. Pegalo en un correo a la dirección indicada.';
    } catch {
      copyResult.textContent = 'No se pudo copiar automáticamente. Seleccioná y copiá el texto de tu consulta manualmente.';
    }
  });
})();
