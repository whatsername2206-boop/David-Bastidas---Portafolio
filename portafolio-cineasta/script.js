/* =====================================================================
   SCRIPT PRINCIPAL DEL SITIO
   ---------------------------------------------------------------------
   Normalmente NO necesitas tocar este archivo.
   Tus datos están en: site-config.js, projects.js y translations.js
   ===================================================================== */
(function () {
  'use strict';

  /* ---------- Datos con protección ante errores de edición ---------- */
  const CFG = (typeof SITE !== 'undefined') ? SITE : { name: 'Nombre del cineasta', links: [] };
  const TXT = (typeof I18N !== 'undefined') ? I18N : { es: {}, en: {}, missing: { es: '[Traducción pendiente]', en: '[Translation pending]' } };
  const CATS = (typeof CATEGORIES !== 'undefined') ? CATEGORIES : ['short film', 'documentary', 'videoclip and live sessions', 'photography', 'other'];
  const PROJECTS_OK = (typeof PROJECTS !== 'undefined') && Array.isArray(PROJECTS);
  const seen = {};
  const LIST = PROJECTS_OK ? PROJECTS.filter(function (p) {
    if (!p || !p.id || !(p.title_es || p.title_en)) { console.warn('[projects.js] Proyecto ignorado: falta "id" o título.', p); return false; }
    if (seen[p.id]) { console.warn('[projects.js] El id "' + p.id + '" está repetido. Cada proyecto necesita un id único.'); return false; }
    seen[p.id] = true;
    return true;
  }) : [];

  const $ = function (s, r) { return (r || document).querySelector(s); };
  const $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  const PAGE = document.body.getAttribute('data-page') || '';
  const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Idioma ---------- */
  const LS_KEY = 'cineasta-lang';
  const WN_PREFIX = 'cineasta-lang:';
  let lang = readLang();

  function readLang() {
    try { const q = new URLSearchParams(location.search).get('lang'); if (q === 'es' || q === 'en') { saveLang(q); return q; } } catch (e) { /* nada */ }
    try { const s = localStorage.getItem(LS_KEY); if (s === 'es' || s === 'en') return s; } catch (e) { /* nada */ }
    try { const s = sessionStorage.getItem(LS_KEY); if (s === 'es' || s === 'en') return s; } catch (e) { /* nada */ }
    if (window.name && window.name.indexOf(WN_PREFIX) === 0) { const w = window.name.slice(WN_PREFIX.length); if (w === 'es' || w === 'en') return w; }
    return 'es';
  }
  function saveLang(l) {
    try { localStorage.setItem(LS_KEY, l); } catch (e) { /* nada */ }
    try { sessionStorage.setItem(LS_KEY, l); } catch (e) { /* nada */ }
    if (!window.name || window.name.indexOf(WN_PREFIX) === 0) window.name = WN_PREFIX + l;
  }
  const other = function () { return lang === 'es' ? 'en' : 'es'; };

  function t(key, vars) {
    let s = (TXT[lang] || {})[key];
    if (s == null) s = (TXT[other()] || {})[key];
    if (s == null) s = key;
    if (vars) s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
    return s;
  }
  const missingMark = function () { return (TXT.missing && TXT.missing[lang]) || '[…]'; };
  const has = function (x) { return Array.isArray(x) ? x.length > 0 : (x != null && String(x).trim() !== ''); };

  /* Devuelve {value, missing, empty}. Si falta el idioma actual pero existe el otro => missing */
  function pick(o, base) {
    const v = o[base + '_' + lang], w = o[base + '_' + other()];
    if (has(v)) return { value: v, missing: false, empty: false };
    if (has(w)) return { value: null, missing: true, empty: false };
    return { value: null, missing: false, empty: true };
  }
  /* Para títulos y funciones: si falta el idioma, se usa el otro sin avisar */
  function pickSoft(o, base) {
    const v = o[base + '_' + lang];
    return has(v) ? v : (o[base + '_' + other()] || '');
  }

  /* ---------- Utilidades DOM ---------- */
  function el(tag, attrs, children) {
    const n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      const v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k === 'html') n.innerHTML = v; /* solo para iconos fijos del sitio */
      else n.setAttribute(k, v === true ? '' : v);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function paragraphs(text, cls) {
    const frag = document.createDocumentFragment();
    String(text).split(/\n\s*\n/).forEach(function (p) {
      if (p.trim()) frag.appendChild(el('p', { class: cls, text: p.trim() }));
    });
    return frag;
  }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); }

  /* Imagen con estado de carga y alternativa si falta el archivo */
  function bindImage(img, wrap, onLoad) {
    wrap.classList.add('is-loading');
    wrap.setAttribute('data-label', t('img.missing'));
    img.addEventListener('load', function () {
      wrap.classList.remove('is-loading');
      img.classList.add('is-loaded');
      if (onLoad) onLoad(img);
    });
    img.addEventListener('error', function () {
      wrap.classList.remove('is-loading');
      wrap.classList.add('is-missing');
      img.style.display = 'none';
    });
    if (img.complete && img.naturalWidth > 0) { wrap.classList.remove('is-loading'); img.classList.add('is-loaded'); if (onLoad) onLoad(img); }
  }

  /* ---------- Cabecera y pie ---------- */
  function renderHeader() {
    const host = $('#site-header');
    if (!host) return;
    const navLinks = [
      ['portfolio.html', 'nav.portfolio', 'portfolio'],
      ['about.html', 'nav.about', 'about'],
      ['contact.html', 'nav.contact', 'contact']
    ];
    host.innerHTML = '';
    host.appendChild(el('a', { class: 'skip-link', href: '#main', 'data-i18n': 'nav.skip' }));
    const header = el('header', { class: 'site-header', id: 'top' });
    const brand = el('a', { class: 'brand', href: 'index.html', 'data-site': 'name' });
    const nav = el('nav', { class: 'nav', id: 'site-nav', 'aria-label': 'Principal' });
    navLinks.forEach(function (l) {
      const current = (PAGE === l[2]) || (PAGE === 'project' && l[2] === 'portfolio');
      nav.appendChild(el('a', { href: l[0], 'data-i18n': l[1], 'aria-current': current ? 'page' : null }));
    });
    const langBox = el('div', { class: 'lang', role: 'group', 'data-i18n-attr': 'aria-label:nav.language' }, [
      el('button', { type: 'button', 'data-lang': 'es', lang: 'es', text: 'ES' }),
      el('span', { 'aria-hidden': 'true', text: '/' }),
      el('button', { type: 'button', 'data-lang': 'en', lang: 'en', text: 'EN' })
    ]);
    const toggle = el('button', { class: 'menu-toggle', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'site-nav' }, [
      el('span', { class: 'menu-toggle__label', 'data-i18n': 'nav.menu' }),
      el('span', { class: 'menu-toggle__bars', 'aria-hidden': 'true' }, [el('i'), el('i')])
    ]);
    const right = el('div', { class: 'header-right' }, [nav, langBox, toggle]);
    header.appendChild(brand);
    header.appendChild(right);
    host.appendChild(header);

    langBox.addEventListener('click', function (e) {
      const b = e.target.closest('button[data-lang]');
      if (b) setLang(b.getAttribute('data-lang'));
    });

    function closeMenu(returnFocus) {
      nav.classList.remove('open');
      document.body.classList.remove('menu-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.querySelector('.menu-toggle__label').setAttribute('data-i18n', 'nav.menu');
      toggle.querySelector('.menu-toggle__label').textContent = t('nav.menu');
      if (returnFocus) toggle.focus();
    }
    toggle.addEventListener('click', function () {
      const open = !nav.classList.contains('open');
      if (!open) { closeMenu(false); return; }
      nav.classList.add('open');
      document.body.classList.add('menu-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.querySelector('.menu-toggle__label').setAttribute('data-i18n', 'nav.close');
      toggle.querySelector('.menu-toggle__label').textContent = t('nav.close');
      const first = nav.querySelector('a'); if (first) first.focus();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) closeMenu(true); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 860 && nav.classList.contains('open')) closeMenu(false); });

    const onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 24); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function renderFooter() {
    const host = $('#site-footer');
    if (!host) return;
    host.innerHTML = '';
    const f = el('footer', { class: 'site-footer' }, [
      el('p', { class: 'site-footer__line' }, [
        el('span', { 'data-footer-copy': '' }),
        el('span', { 'data-i18n': 'footer.rights' })
      ]),
      el('a', { class: 'site-footer__top', href: '#top', 'data-i18n': 'footer.top' })
    ]);
    host.appendChild(f);
  }

  /* Aplica textos fijos y datos del sitio a todo lo marcado con data-* */
  function applyStatic() {
    document.documentElement.setAttribute('lang', lang);
    $$('[data-i18n]').forEach(function (n) { n.textContent = t(n.getAttribute('data-i18n')); });
    $$('[data-i18n-attr]').forEach(function (n) {
      n.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        const kv = pair.split(':'); if (kv.length === 2) n.setAttribute(kv[0].trim(), t(kv[1].trim()));
      });
    });
    $$('[data-site="name"]').forEach(function (n) { n.textContent = CFG.name; });
    $$('[data-site-i18n]').forEach(function (n) { n.textContent = pickSoft(CFG, n.getAttribute('data-site-i18n')); });
    $$('[data-footer-copy]').forEach(function (n) { n.textContent = '© ' + new Date().getFullYear() + ' ' + CFG.name + '. '; });
    $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false'); });
    $$('.video-controls [data-act]').forEach(updateVideoButtons);
  }

  function setTitle(part) {
    document.title = part ? (part + ' — ' + CFG.name) : (CFG.name + ' — ' + pickSoft(CFG, 'tagline'));
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', CFG.name + ' — ' + pickSoft(CFG, 'tagline') + '.');
  }

  function setLang(l) {
    if (l === lang) return;
    lang = l;
    saveLang(l);
    try {
      const u = new URL(location.href);
      if (u.searchParams.has('lang')) { u.searchParams.set('lang', l); history.replaceState(null, '', u.toString()); }
    } catch (e) { /* nada */ }
    const y = window.scrollY;
    applyStatic();
    renderPage();
    applyStatic();
    window.scrollTo(0, y);
  }

  /* ---------- Etiquetas de categoría ---------- */
  const catLabel = function (id) { return t('cat.' + id); };

  /* =================================================================
     PÁGINA: INICIO (portada)
     ================================================================= */
  let heroVideo = null;

  function updateVideoButtons(btn) {
    if (!heroVideo) return;
    const act = btn.getAttribute('data-act');
    if (act === 'pause') {
      const paused = heroVideo.paused;
      btn.setAttribute('aria-label', t(paused ? 'video.play' : 'video.pause'));
      btn.classList.toggle('is-off', paused);
    } else if (act === 'sound') {
      const muted = heroVideo.muted;
      btn.setAttribute('aria-label', t(muted ? 'video.unmute' : 'video.mute'));
      btn.classList.toggle('is-off', muted);
    }
  }

  function initHome() {
    setTitle('');
    const media = $('#hero-media');
    const img = $('#hero-img');
    if (img) {
      img.addEventListener('load', function () { img.classList.add('is-loaded'); });
      img.addEventListener('error', function () { img.style.display = 'none'; });
      img.setAttribute('src', CFG.home_image || '');
      if (img.complete && img.naturalWidth > 0) img.classList.add('is-loaded');
      if (!CFG.home_image) img.style.display = 'none';
    }
    const controls = $('#hero-controls');
    if (!CFG.home_video || !media || heroVideo) return;

    const v = el('video', { class: 'hero__video', muted: true, loop: true, playsinline: true, preload: 'metadata', 'aria-hidden': 'true', tabindex: '-1' });
    v.muted = true;
    if (CFG.home_image) v.setAttribute('poster', CFG.home_image);
    v.setAttribute('src', CFG.home_video);
    heroVideo = v;
    media.appendChild(v);

    v.addEventListener('error', function () {
      /* Si el archivo no existe o no se puede reproducir, se conserva la imagen */
      v.remove(); heroVideo = null;
      if (controls) controls.hidden = true;
    });
    v.addEventListener('playing', function () { v.classList.add('is-playing'); $$('.video-controls [data-act]').forEach(updateVideoButtons); });
    v.addEventListener('pause', function () { $$('.video-controls [data-act]').forEach(updateVideoButtons); });
    v.addEventListener('volumechange', function () { $$('.video-controls [data-act]').forEach(updateVideoButtons); });

    const saveData = navigator.connection && navigator.connection.saveData;
    if (!REDUCED && !saveData) {
      v.setAttribute('preload', 'auto');
      const p = v.play(); if (p && p.catch) p.catch(function () { /* el navegador bloqueó el autoplay: queda la imagen y el botón de reproducir */ });
    }
    if (controls) {
      controls.hidden = false;
      controls.addEventListener('click', function (e) {
        const b = e.target.closest('[data-act]'); if (!b || !heroVideo) return;
        if (b.getAttribute('data-act') === 'pause') { heroVideo.paused ? heroVideo.play() : heroVideo.pause(); }
        else { heroVideo.muted = !heroVideo.muted; }
        updateVideoButtons(b);
      });
      $$('.video-controls [data-act]').forEach(updateVideoButtons);
    }
  }

  /* =================================================================
     PÁGINA: PORTAFOLIO
     ================================================================= */
  let currentFilter = 'all';

  function readFilterFromHash() {
    const h = decodeURIComponent((location.hash || '').replace('#', ''));
    return (h === 'all' || CATS.indexOf(h) !== -1) ? h : 'all';
  }

  function renderPortfolio() {
    setTitle(t('portfolio.title'));
    const filters = $('#filters'), grid = $('#grid'), empty = $('#empty'), count = $('#count');
    if (!filters || !grid) return;

    if (!PROJECTS_OK) {
      clear(grid);
      grid.appendChild(el('p', { class: 'notice', text: 'No se pudo leer projects.js. Revisa que no falte ninguna coma, comilla o llave. / Could not read projects.js. Check for a missing comma, quote or brace.' }));
      return;
    }

    clear(filters);
    ['all'].concat(CATS).forEach(function (id) {
      const b = el('button', { type: 'button', class: 'filter', 'data-cat': id, 'aria-pressed': id === currentFilter ? 'true' : 'false', text: catLabel(id) });
      filters.appendChild(b);
    });

    clear(grid);
    const items = LIST.filter(function (p) { return currentFilter === 'all' || p.category === currentFilter; });
    items.forEach(function (p, i) {
      const cover = el('span', { class: 'card__media' });
      const img = el('img', { src: p.cover_image || '', alt: pickSoft(p, 'title'), loading: i < 3 ? 'eager' : 'lazy', decoding: 'async' });
      cover.appendChild(img);
      bindImage(img, cover);
      const card = el('a', { class: 'card', href: 'project.html?id=' + encodeURIComponent(p.id), style: '--i:' + Math.min(i, 9) }, [
        cover,
        el('span', { class: 'card__info' }, [
          el('span', { class: 'card__title', text: pickSoft(p, 'title') }),
          el('span', { class: 'card__meta', text: [p.year, catLabel(p.category)].filter(Boolean).join('  ·  ') })
        ])
      ]);
      grid.appendChild(card);
    });

    const n = items.length;
    empty.hidden = n !== 0;
    empty.textContent = t('portfolio.empty');
    count.textContent = (n === 1) ? t('portfolio.count.one') : t('portfolio.count.many', { n: n });
  }

  function initPortfolio() {
    currentFilter = readFilterFromHash();
    $('#filters').addEventListener('click', function (e) {
      const b = e.target.closest('.filter'); if (!b) return;
      currentFilter = b.getAttribute('data-cat');
      try { history.replaceState(null, '', currentFilter === 'all' ? location.pathname + location.search : '#' + currentFilter); } catch (er) { /* nada */ }
      renderPortfolio();
      const nb = $('.filter[data-cat="' + currentFilter + '"]'); if (nb) nb.focus({ preventScroll: true });
    });
    window.addEventListener('hashchange', function () { currentFilter = readFilterFromHash(); renderPortfolio(); });
    renderPortfolio();
  }

  /* =================================================================
     PÁGINA: PROYECTO
     ================================================================= */

  /* Reconoce enlaces de YouTube, Vimeo o archivos de video propios */
  function parseVideo(url) {
    if (!has(url)) return null;
    url = String(url).trim();
    let m;
    if (/\.(mp4|webm|ogv|mov)(\?.*)?$/i.test(url)) return { type: 'file', src: url };
    m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{6,})/i);
    if (m) return { type: 'youtube', src: 'https://www.youtube-nocookie.com/embed/' + m[1] + '?autoplay=1&rel=0&modestbranding=1' };
    m = url.match(/vimeo\.com\/(?:.*\/)?(\d{5,})(?:\/([a-z0-9]+))?/i) || url.match(/player\.vimeo\.com\/video\/(\d+)/i);
    if (m) return { type: 'vimeo', src: 'https://player.vimeo.com/video/' + m[1] + '?autoplay=1&dnt=1' + (m[2] ? '&h=' + m[2] : '') };
    return { type: 'link', src: url };
  }

  function buildVideo(p) {
    const info = parseVideo(p.video_url);
    const box = el('div', { class: 'video media' });
    const ratio = el('div', { class: 'video__frame' });
    box.appendChild(ratio);
    const poster = function () {
      if (!p.cover_image) return null;
      const im = el('img', { class: 'video__poster', src: p.cover_image, alt: '', decoding: 'async' });
      bindImage(im, box);
      return im;
    };
    if (!info) {
      const im = poster(); if (im) ratio.appendChild(im);
      ratio.appendChild(el('p', { class: 'video__empty', text: t('project.novideo') }));
      box.classList.add('video--empty');
      return box;
    }
    if (info.type === 'file') {
      const v = el('video', { class: 'video__player', controls: true, preload: 'none', playsinline: true, poster: p.cover_image || null, src: info.src, 'aria-label': pickSoft(p, 'title') });
      ratio.appendChild(v);
      return box;
    }
    if (info.type === 'link') {
      const im = poster(); if (im) ratio.appendChild(im);
      ratio.appendChild(el('a', { class: 'video__link', href: info.src, target: '_blank', rel: 'noopener', text: t('project.playvideo') + ' ↗' }));
      return box;
    }
    /* YouTube / Vimeo: el reproductor solo se carga al hacer clic (más rápido y privado) */
    const im = poster(); if (im) ratio.appendChild(im);
    const btn = el('button', { class: 'video__play', type: 'button', 'aria-label': t('project.playvideo') + ': ' + pickSoft(p, 'title') }, [
      el('span', { class: 'video__play-icon', 'aria-hidden': 'true', html: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>' }),
      el('span', { class: 'video__play-text', text: t('project.playvideo') })
    ]);
    btn.addEventListener('click', function () {
      const f = el('iframe', { class: 'video__iframe', src: info.src, title: pickSoft(p, 'title'), allow: 'autoplay; fullscreen; picture-in-picture', allowfullscreen: true, referrerpolicy: 'strict-origin-when-cross-origin' });
      clear(ratio); ratio.appendChild(f);
    });
    ratio.appendChild(btn);
    return box;
  }

  function buildMeta(p) {
    const dl = el('dl', { class: 'meta' });
    const add = function (k, v) { if (!has(v)) return; dl.appendChild(el('div', null, [el('dt', { text: t(k) }), el('dd', { text: v })])); };
    add('project.year', p.year);
    add('project.category', catLabel(p.category));
    const role = pickSoft(p, 'role'); add('project.role', role);
    return dl;
  }

  function textSection(labelKey, p, field, extraClass) {
    const r = pick(p, field);
    if (r.empty) return null;
    const sec = el('section', { class: 'p-block reveal ' + (extraClass || '') }, [el('h2', { class: 'label', text: t(labelKey) })]);
    if (r.missing) sec.appendChild(el('p', { class: 'is-pending', text: missingMark() }));
    else sec.appendChild(paragraphs(r.value));
    return sec;
  }

  function creditsSection(p) {
    const r = pick(p, 'credits');
    if (r.empty) return null;
    const sec = el('section', { class: 'p-block reveal' }, [el('h2', { class: 'label', text: t('project.credits') })]);
    if (r.missing) { sec.appendChild(el('p', { class: 'is-pending', text: missingMark() })); return sec; }
    const dl = el('dl', { class: 'credits' });
    r.value.forEach(function (c) {
      if (Array.isArray(c)) dl.appendChild(el('div', null, [el('dt', { text: c[0] }), el('dd', { text: c[1] || '' })]));
      else dl.appendChild(el('div', null, [el('dd', { text: String(c) })]));
    });
    sec.appendChild(dl);
    return sec;
  }

  function demoBadge(p) {
    return p.demo ? el('p', { class: 'badge', text: t('project.demo') }) : null;
  }

  function normGallery(p) {
    return (p.gallery || []).map(function (g, i) {
      const o = (typeof g === 'string') ? { src: g } : g;
      const alt = pick(o, 'alt');
      return { src: o.src, alt: alt.value || (pickSoft(p, 'title') + ' — ' + t('project.gallery') + ' ' + (i + 1)), caption: pick(o, 'caption').value || '' };
    }).filter(function (g) { return g.src; });
  }

  function buildGallery(p, cls) {
    const items = normGallery(p);
    if (!items.length) return null;
    const sec = el('section', { class: 'gallery ' + cls, 'aria-label': t('project.gallery') });
    items.forEach(function (g, i) {
      const media = el('span', { class: 'media g-media' });
      const img = el('img', { src: g.src, alt: g.alt, loading: i < 2 ? 'eager' : 'lazy', decoding: 'async' });
      media.appendChild(img);
      const btn = el('button', { class: 'g-btn', type: 'button', 'aria-label': t('gallery.open') + ' ' + (i + 1) + '/' + items.length }, [media]);
      const item = el('figure', { class: 'g-item reveal' }, [btn]);
      bindImage(img, media, function (im) {
        const r = im.naturalWidth / im.naturalHeight;
        media.style.aspectRatio = im.naturalWidth + ' / ' + im.naturalHeight;
        item.classList.toggle('is-tall', r <= 1.15);
      });
      btn.addEventListener('click', function () { openLightbox(items, i, btn); });
      sec.appendChild(item);
    });
    return sec;
  }

  function buildPager(p) {
    if (LIST.length < 2) return el('nav', { class: 'pager pager--single', 'aria-label': t('project.back') }, [el('a', { class: 'pager__back', href: 'portfolio.html', text: '← ' + t('project.back') })]);
    const i = LIST.indexOf(p);
    const prev = LIST[(i - 1 + LIST.length) % LIST.length];
    const next = LIST[(i + 1) % LIST.length];
    const half = function (proj, dir) {
      const bg = el('span', { class: 'pager__bg media' });
      if (proj.cover_image) { const im = el('img', { src: proj.cover_image, alt: '', loading: 'lazy', decoding: 'async' }); bg.appendChild(im); bindImage(im, bg); }
      return el('a', { class: 'pager__item pager__item--' + dir, href: 'project.html?id=' + encodeURIComponent(proj.id) }, [
        bg,
        el('span', { class: 'pager__text' }, [
          el('span', { class: 'label', text: (dir === 'prev' ? '← ' : '') + t(dir === 'prev' ? 'project.prev' : 'project.next') + (dir === 'next' ? ' →' : '') }),
          el('span', { class: 'pager__title', text: pickSoft(proj, 'title') })
        ])
      ]);
    };
    return el('nav', { class: 'pager', 'aria-label': 'Proyectos / Projects' }, [
      half(prev, 'prev'),
      el('a', { class: 'pager__back', href: 'portfolio.html#' + (p.category || ''), text: t('project.back') }),
      half(next, 'next')
    ]);
  }

  function renderProject() {
    const main = $('#main');
    clear(main);
    const id = new URLSearchParams(location.search).get('id');
    const p = LIST.filter(function (x) { return x.id === id; })[0];
    if (!p) {
      setTitle(t('project.notfound.title'));
      main.appendChild(el('section', { class: 'notfound wrap' }, [
        el('h1', { class: 'serif', text: t('project.notfound.title') }),
        el('p', { text: t('project.notfound.text') }),
        el('a', { class: 'link-arrow', href: 'portfolio.html', text: '← ' + t('project.back') })
      ]));
      return;
    }
    const title = pickSoft(p, 'title');
    setTitle(title);
    const layout = ['editorial', 'split', 'centered'].indexOf(p.layout) !== -1 ? p.layout : 'editorial';
    const art = el('article', { class: 'project project--' + layout });
    const head = el('header', { class: 'p-head' }, [demoBadge(p), el('h1', { class: 'p-title serif', text: title }), buildMeta(p)]);
    const desc = textSection('project.description', p, 'description');
    const syn = textSection('project.synopsis', p, 'synopsis');
    const cred = creditsSection(p);
    const video = buildVideo(p);

    if (layout === 'split') {
      const side = el('aside', { class: 'p-side' }, [
        el('a', { class: 'link-arrow p-back', href: 'portfolio.html#' + (p.category || ''), text: '← ' + t('project.back') }),
        head, desc, syn, cred
      ]);
      const mainCol = el('div', { class: 'p-main' }, [video, buildGallery(p, 'gallery--stack')]);
      art.appendChild(el('div', { class: 'split' }, [side, mainCol]));
    } else if (layout === 'centered') {
      art.appendChild(el('div', { class: 'wrap' }, [head]));
      art.appendChild(el('div', { class: 'p-video wrap wrap--wide' }, [video]));
      art.appendChild(el('div', { class: 'p-texts wrap wrap--narrow' }, [desc, syn, cred]));
      art.appendChild(el('div', { class: 'wrap wrap--wide' }, [buildGallery(p, 'gallery--stagger')]));
    } else {
      art.appendChild(el('div', { class: 'p-video wrap wrap--wide' }, [video]));
      art.appendChild(el('div', { class: 'wrap wrap--wide' }, [head]));
      art.appendChild(el('div', { class: 'p-texts wrap wrap--wide' }, [el('div', { class: 'p-texts__a' }, [desc]), el('div', { class: 'p-texts__b' }, [syn, cred])]));
      art.appendChild(el('div', { class: 'wrap wrap--wide' }, [buildGallery(p, 'gallery--mosaic')]));
    }
    main.appendChild(art);
    main.appendChild(buildPager(p));
    observeReveal();
  }

  /* ---------- Lightbox (ampliar imágenes) ---------- */
  let lb = null;
  function ensureLightbox() {
    if (lb) return lb;
    const root = el('div', { class: 'lightbox', role: 'dialog', 'aria-modal': 'true', hidden: true }, [
      el('button', { class: 'lb-btn lb-close', type: 'button' }),
      el('button', { class: 'lb-btn lb-prev', type: 'button', html: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>' }),
      el('figure', { class: 'lb-fig media' }, [el('img', { class: 'lb-img', alt: '' }), el('figcaption', { class: 'lb-cap' })]),
      el('button', { class: 'lb-btn lb-next', type: 'button', html: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M9 4l8 8-8 8" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>' }),
      el('p', { class: 'lb-count', 'aria-live': 'polite' })
    ]);
    document.body.appendChild(root);
    lb = { root: root, img: $('.lb-img', root), cap: $('.lb-cap', root), fig: $('.lb-fig', root), count: $('.lb-count', root),
      close: $('.lb-close', root), prev: $('.lb-prev', root), next: $('.lb-next', root), items: [], i: 0, opener: null };
    lb.close.addEventListener('click', closeLightbox);
    lb.prev.addEventListener('click', function () { stepLightbox(-1); });
    lb.next.addEventListener('click', function () { stepLightbox(1); });
    root.addEventListener('click', function (e) { if (e.target === root || e.target === lb.fig) closeLightbox(); });
    document.addEventListener('keydown', function (e) {
      if (root.hidden) return;
      if (e.key === 'Escape') { closeLightbox(); }
      else if (e.key === 'ArrowLeft') { stepLightbox(-1); }
      else if (e.key === 'ArrowRight') { stepLightbox(1); }
      else if (e.key === 'Tab') {
        const f = [lb.close, lb.prev, lb.next].filter(function (b) { return !b.hidden; });
        const idx = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(idx + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    });
    let x0 = null;
    root.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
    root.addEventListener('pointerup', function (e) {
      if (x0 == null) return; const dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 60) stepLightbox(dx > 0 ? -1 : 1);
    });
    return lb;
  }
  function showLightboxItem() {
    const g = lb.items[lb.i];
    lb.fig.classList.remove('is-missing'); lb.fig.classList.add('is-loading');
    lb.fig.setAttribute('data-label', t('img.missing'));
    lb.img.style.display = '';
    lb.img.classList.remove('is-loaded');
    lb.img.onload = function () { lb.fig.classList.remove('is-loading'); lb.img.classList.add('is-loaded'); };
    lb.img.onerror = function () { lb.fig.classList.remove('is-loading'); lb.fig.classList.add('is-missing'); lb.img.style.display = 'none'; };
    lb.img.src = g.src; lb.img.alt = g.alt;
    lb.cap.textContent = g.caption || '';
    lb.count.textContent = (lb.i + 1) + ' / ' + lb.items.length;
    const single = lb.items.length < 2;
    lb.prev.hidden = single; lb.next.hidden = single;
    [-1, 1].forEach(function (d) { if (!single) { const n = lb.items[(lb.i + d + lb.items.length) % lb.items.length]; const pre = new Image(); pre.src = n.src; } });
  }
  function openLightbox(items, i, opener) {
    ensureLightbox();
    lb.items = items; lb.i = i; lb.opener = opener;
    lb.root.setAttribute('aria-label', t('project.gallery'));
    lb.close.setAttribute('aria-label', t('gallery.close'));
    lb.prev.setAttribute('aria-label', t('gallery.prev'));
    lb.next.setAttribute('aria-label', t('gallery.next'));
    lb.close.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>';
    showLightboxItem();
    lb.root.hidden = false;
    requestAnimationFrame(function () { lb.root.classList.add('is-open'); });
    document.body.classList.add('lb-open');
    lb.close.focus();
  }
  function stepLightbox(d) {
    if (lb.items.length < 2) return;
    lb.i = (lb.i + d + lb.items.length) % lb.items.length;
    showLightboxItem();
  }
  function closeLightbox() {
    lb.root.classList.remove('is-open');
    lb.root.hidden = true;
    document.body.classList.remove('lb-open');
    if (lb.opener && document.contains(lb.opener)) lb.opener.focus();
  }

  /* ---------- Aparición suave al hacer scroll ---------- */
  let io = null;
  function observeReveal() {
    const nodes = $$('.reveal:not(.in)');
    if (!('IntersectionObserver' in window) || REDUCED) { nodes.forEach(function (n) { n.classList.add('in'); }); return; }
    if (!io) io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  /* =================================================================
     PÁGINA: SOBRE MÍ
     ================================================================= */
  function contactBlock(host) {
    clear(host);
    if (has(CFG.email)) host.appendChild(el('a', { class: 'mail serif', href: 'mailto:' + CFG.email, text: CFG.email }));
    const ul = el('ul', { class: 'links' });
    (CFG.links || []).forEach(function (l) {
      if (!l || !has(l.url)) return;
      ul.appendChild(el('li', null, [el('a', { href: l.url, target: '_blank', rel: 'noopener noreferrer' }, [el('span', { text: l.label }), el('span', { class: 'arrow', 'aria-hidden': 'true', text: '↗' })])]));
    });
    if (ul.children.length) host.appendChild(ul);
  }

  function longText(host, field) {
    clear(host);
    const r = pick(CFG, field);
    if (r.empty) { host.parentNode && host.parentNode.setAttribute('hidden', ''); return; }
    host.parentNode && host.parentNode.removeAttribute('hidden');
    if (r.missing) host.appendChild(el('p', { class: 'is-pending', text: missingMark() }));
    else host.appendChild(paragraphs(r.value));
  }

  function renderAbout() {
    setTitle(t('about.title'));
    const ph = $('#about-photo');
    if (ph && !ph.getAttribute('data-ready')) {
      ph.setAttribute('data-ready', '1');
      const img = el('img', { src: CFG.about_photo || '', alt: '', decoding: 'async' });
      ph.appendChild(img);
      bindImage(img, ph);
      if (!CFG.about_photo) { ph.classList.remove('is-loading'); ph.classList.add('is-missing'); img.style.display = 'none'; }
    }
    const img = $('#about-photo img'); if (img) img.setAttribute('alt', pickSoft(CFG, 'about_photo_alt'));
    longText($('#about-bio'), 'bio');
    longText($('#about-statement'), 'statement');
    longText($('#about-vision'), 'vision');
    const dl = $('#about-disciplines'); clear(dl);
    const r = pick(CFG, 'disciplines');
    if (r.missing) dl.appendChild(el('li', { class: 'is-pending', text: missingMark() }));
    else if (!r.empty) r.value.forEach(function (d) { dl.appendChild(el('li', { text: d })); });
    contactBlock($('#about-contact'));
  }

  function renderContact() {
    setTitle(t('contact.title'));
    contactBlock($('#contact-links'));
  }

  /* ---------- Orquestación ---------- */
  function renderPage() {
    if (PAGE === 'home') initHome();
    else if (PAGE === 'portfolio') renderPortfolio();
    else if (PAGE === 'project') renderProject();
    else if (PAGE === 'about') renderAbout();
    else if (PAGE === 'contact') renderContact();
    else setTitle(t('404.title'));
    observeReveal();
  }

  /* Transición suave entre páginas */
  function initTransitions() {
    document.addEventListener('click', function (e) {
      if (REDUCED || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest('a[href]');
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
      const u = new URL(a.href, location.href);
      if (u.origin !== location.origin || u.protocol === 'mailto:') return;
      if (u.pathname === location.pathname && u.search === location.search && u.hash) return;
      e.preventDefault();
      document.body.classList.add('is-leaving');
      setTimeout(function () { location.href = u.href; }, 220);
    });
    window.addEventListener('pageshow', function (e) { if (e.persisted) document.body.classList.remove('is-leaving'); });
  }

  function boot() {
    renderHeader();
    renderFooter();
    if (PAGE === 'portfolio') { initPortfolio(); }
    else { renderPage(); }
    applyStatic();
    if (PAGE === 'portfolio') applyStatic();
    initTransitions();
    document.body.classList.add('is-ready');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
