/* ==========================================================================
   NIRAKAR — site script
   Renders pages from content/projects.js. Motion is kept to what explains
   something: one short entrance per page, media fading in as it arrives,
   the pinned showcase, and quick colour changes on hover (in the CSS).
   One easing curve everywhere (power3.out = the CSS --ease).
   ========================================================================== */
(() => {
  'use strict';

  const DATA = window.NIRAKAR;
  const SITE = DATA.site;
  const PROJECTS = DATA.projects;
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const page = document.body.dataset.page;

  const EASE = 'power3.out';
  const FAST = 0.16;     // hover, press
  const ENTER = 0.45;    // things arriving
  const RISE = 12;       // px an entrance rises

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const img = (slug, name, small) => `media/${slug}/${name}${small ? '-sm' : ''}.webp`;
  const file = (slug, name) => `media/${slug}/${name}`;
  const projectUrl = p => `project.html?p=${encodeURIComponent(p.slug)}`;
  const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
  const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  const caption = text => text ? `<figcaption class="mono"><span class="mark" aria-hidden="true">◯</span><span>${esc(text)}</span></figcaption>` : '';
  const store = {
    get: k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} },
    del: k => { try { sessionStorage.removeItem(k); } catch (e) {} },
  };

  // Always start a page at the top (anchors are handled below).
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (!location.hash) window.scrollTo(0, 0);

  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: EASE, duration: ENTER });

  // ---------------------------------------------------------------- shared bits
  $$('[data-year]').forEach(el => (el.textContent = SITE.year));
  $$('[data-location]').forEach(el => (el.textContent = SITE.location));
  $$('[data-disciplines]').forEach(el => (el.textContent = SITE.disciplines.join(' · ')));

  // Smooth scroll (keeps the pinned showcase steady)
  let lenis = null;
  if (!reduce) {
    lenis = new Lenis({ lerp: 0.12, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const scrollToTarget = (target, immediate) => {
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { offset: 0, immediate: !!immediate, duration: 1.2 });
    else target.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' });
  };

  // Refresh trigger positions when late content (images, fonts) changes the layout
  let refreshTimer;
  const queueRefresh = () => { clearTimeout(refreshTimer); refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 150); };
  if (document.fonts) document.fonts.ready.then(queueRefresh);
  window.addEventListener('load', queueRefresh);

  // ---------------------------------------------------------------- page transitions (a quick fade)
  const curtain = $('.curtain');
  const entering = store.get('nk-transit') === '1';
  store.del('nk-transit');
  if (entering && !reduce) gsap.fromTo(curtain, { opacity: 1 }, { opacity: 0, duration: 0.3 });
  else gsap.set(curtain, { opacity: 0 });
  window.addEventListener('pageshow', e => { if (e.persisted) gsap.set(curtain, { opacity: 0 }); });

  document.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    const href = a.getAttribute('href');
    if (!href) return;
    if (href.startsWith('#')) {
      const t = href.length > 1 && $(href);
      if (t) { e.preventDefault(); scrollToTarget(t); history.replaceState(null, '', href); }
      return;
    }
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || /^(mailto|tel):/.test(href)) return;
    const samePage = url.pathname === location.pathname && url.search === location.search;
    if (samePage && url.hash) { e.preventDefault(); scrollToTarget($(url.hash)); return; }
    if (reduce) return;
    e.preventDefault();
    store.set('nk-transit', '1');
    gsap.to(curtain, { opacity: 1, duration: 0.25, onComplete: () => (location.href = a.href) });
  });

  // ---------------------------------------------------------------- media fade-in as it arrives
  function arrive(els) {
    if (reduce || !els.length) return;
    els.forEach(el => gsap.from(el, {
      autoAlpha: 0, y: RISE, clearProps: 'opacity,visibility,transform',
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
    }));
  }

  // Manifesto / summary: plain text, with the Devanagari word set apart in the secondary colour.
  function setText(el, text) {
    el.innerHTML = esc(text).replace(/([ऀ-ॿ]+)/g, '<span class="deva">$1</span>');
  }

  // Autoplay muted loops only while they are on screen (saves battery and bandwidth).
  const loopObserver = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) {
        if (target.preload === 'none') target.preload = 'auto';
        target.play().then(() => target.closest('.card')?.classList.add('is-playing')).catch(() => {});
      } else target.pause();
    });
  }, { threshold: 0.2 });

  $$('img').forEach(i => !i.complete && i.addEventListener('load', queueRefresh, { once: true }));

  // ==========================================================================
  // HOME
  // ==========================================================================
  if (page === 'home') {
    const featured = PROJECTS.filter(p => p.featured !== false);

    // ---- Showcase cards
    const track = $('[data-showcase]');
    track.innerHTML = featured.map((p, i) => `
      <a class="card" href="${projectUrl(p)}">
        <div class="card__media">
          <img src="${img(p.slug, p.cover)}" alt="${esc(p.title)}" loading="${i < 3 ? 'eager' : 'lazy'}" decoding="async">
          ${p.coverVideo ? `<video src="${file(p.slug, p.coverVideo)}" muted loop playsinline preload="none" aria-hidden="true"></video>` : ''}
        </div>
        <div class="card__info">
          <h3 class="card__title display">${esc(p.title)}</h3>
          <span class="card__meta mono"><span>${esc(p.disciplines[0])}</span><span>${esc(p.status)}</span></span>
        </div>
      </a>`).join('');
    $$('video', track).forEach(v => loopObserver.observe(v));

    const showcase = $('.showcase');
    const mm = gsap.matchMedia();
    mm.add({ wide: '(min-width: 821px)', narrow: '(max-width: 820px)' }, ctx => {
      if (ctx.conditions.narrow || reduce) { showcase.classList.add('is-static'); return () => showcase.classList.remove('is-static'); }
      const distance = () => track.scrollWidth - innerWidth;
      gsap.to(track, {
        x: () => -distance(), ease: 'none',
        scrollTrigger: {
          trigger: '.showcase__pin', pin: true, scrub: 1, start: 'top top',
          end: () => '+=' + distance(), invalidateOnRefresh: true,
          onUpdate: self => gsap.set('.showcase__progress i', { scaleX: self.progress }),
        },
      });
    });

    // ---- Crafts (counts) + index filters
    const counts = Object.fromEntries(SITE.disciplines.map(d => [d, PROJECTS.filter(p => p.disciplines.includes(d)).length]));
    const craftsLine = $('[data-crafts-line]');
    if (craftsLine) {
      const n = SITE.disciplines.length;
      const word = NUMBER_WORDS[n] || String(n);
      craftsLine.textContent = `${word[0].toUpperCase() + word.slice(1)} crafts, one studio. Pick one to see the work.`;
    }
    $('[data-disc-list]').innerHTML = SITE.disciplines.map((d, i) => `
      <li><a class="disc" href="#index" data-filter-link="${esc(d)}">
        <span class="mono muted">${i + 1}</span>
        <span class="disc__name display">${esc(d)}</span>
        <span class="disc__count mono">${counts[d] ? plural(counts[d], 'work') : 'Soon'}</span>
      </a></li>`).join('');

    const filters = $('[data-filters]');
    const used = ['All', ...SITE.disciplines.filter(d => counts[d])];
    filters.innerHTML = used.map(d => `<button class="chip${d === 'All' ? ' is-on' : ''}" type="button" data-filter="${esc(d)}">${esc(d)}<span class="count">${d === 'All' ? PROJECTS.length : counts[d]}</span></button>`).join('');
    $('[data-count]').textContent = plural(PROJECTS.length, 'project');

    const rows = $('[data-rows]');
    rows.innerHTML = PROJECTS.map((p, i) => `
      <a class="row" href="${projectUrl(p)}" data-slug="${p.slug}" data-disc="${esc(p.disciplines.join('|'))}">
        <span class="row__num mono">${i + 1}</span>
        <img class="row__thumb" src="${img(p.slug, p.cover, true)}" alt="" loading="lazy">
        <span class="row__title display">${esc(p.title)}</span>
        <span class="row__disc mono">${esc(p.disciplines.join(' · '))}</span>
        <span class="row__status mono">${esc(p.status)}</span>
      </a>`).join('');

    const applyFilter = d => {
      $$('.chip', filters).forEach(c => c.classList.toggle('is-on', c.dataset.filter === d));
      const shown = $$('.row', rows).filter(r => {
        const hit = d === 'All' || r.dataset.disc.split('|').includes(d);
        r.classList.toggle('is-hidden', !hit);
        return hit;
      });
      if (!reduce) gsap.fromTo(shown.slice(0, 6), { autoAlpha: 0 }, { autoAlpha: 1, duration: ENTER, stagger: 0.05, overwrite: true, clearProps: 'opacity,visibility' });
      queueRefresh();
    };
    filters.addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) applyFilter(c.dataset.filter); });
    $$('[data-filter-link]').forEach(a => a.addEventListener('click', () => applyFilter(a.dataset.filterLink)));

    // Preview of the project under the cursor in the index. It follows whichever row is really under
    // the cursor, re-checked on scroll, so it never stays open over other sections.
    const preview = $('.hover-preview');
    if (finePointer && !reduce) {
      const pimg = $('img', preview);
      const px = gsap.quickTo(preview, 'x', { duration: 0.3, ease: EASE });
      const py = gsap.quickTo(preview, 'y', { duration: 0.3, ease: EASE });
      let pointer = null, current = null;
      const show = r => {
        if (r === current) return;
        current = r;
        if (!r) { gsap.to(preview, { autoAlpha: 0, duration: FAST, overwrite: 'auto' }); return; }
        const p = PROJECTS.find(x => x.slug === r.dataset.slug);
        const src = img(p.slug, p.cover, true);
        if (!pimg.src.endsWith(src)) pimg.src = src;
        gsap.to(preview, { autoAlpha: 1, duration: FAST, overwrite: 'auto' });
      };
      const rowAt = (x, y) => document.elementFromPoint(x, y)?.closest('.rows .row:not(.is-hidden)') || null;
      window.addEventListener('pointermove', e => {
        pointer = { x: e.clientX, y: e.clientY };
        px(e.clientX + 32); py(e.clientY - 120);
        show(rowAt(e.clientX, e.clientY));
      }, { passive: true });
      const recheck = () => pointer && show(rowAt(pointer.x, pointer.y));
      if (lenis) lenis.on('scroll', recheck); else window.addEventListener('scroll', recheck, { passive: true });
      document.documentElement.addEventListener('pointerleave', () => { pointer = null; show(null); });
    }

    // ---- Manifesto, studio
    setText($('[data-manifesto]'), SITE.manifesto);
    arrive($$('[data-reveal-media]'));

    // ---- Contact
    const contactLink = $('[data-contact-link]');
    contactLink.href = SITE.email ? `mailto:${SITE.email}` : SITE.instagram;
    if (!SITE.email) { contactLink.target = '_blank'; contactLink.rel = 'noopener'; }
    $('[data-contact-buttons]').innerHTML = [
      SITE.email ? `<a class="btn" href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>` : '',
      `<a class="btn" href="${esc(SITE.instagram)}" target="_blank" rel="noopener">Instagram ${esc(SITE.instagramHandle)} ↗</a>`,
    ].join('');

    // ---- Footer marquee: a slow, steady crawl
    const marquee = $('[data-marquee]');
    const words = [...SITE.disciplines, SITE.tagline.replace(/\.$/, '')];
    marquee.innerHTML = [...words, ...words].map(w => `<span>${esc(w)}</span>`).join('');
    if (!reduce) gsap.to(marquee, { xPercent: -50, ease: 'none', duration: 80, repeat: -1 });

    // ---- The one entrance on load
    const heroIn = () => {
      if (reduce) return;
      gsap.from(['.nav', '.hero__logo', '.hero__tag', '.hero__foot'], { autoAlpha: 0, y: RISE, stagger: 0.05, clearProps: 'opacity,visibility,transform' });
    };

    // ---- Loader (first visit in a session only): the wordmark fades in, then the page appears
    const loader = $('.loader');
    const afterLoad = () => {
      store.set('nk-seen', '1');
      heroIn();
      if (location.hash) scrollToTarget($(location.hash), true);
    };
    if (root.classList.contains('no-loader') || reduce) {
      if (loader) loader.remove();
      afterLoad();
    } else {
      lenis && lenis.stop();
      gsap.timeline({ onComplete: () => { loader.remove(); lenis && lenis.start(); } })
        .to('.loader__logo', { autoAlpha: 1, duration: 0.5 })
        .to(loader, { autoAlpha: 0, duration: ENTER }, '+=0.5')
        .add(afterLoad, '-=0.3');
    }
  }

  // ==========================================================================
  // PROJECT
  // ==========================================================================
  if (page === 'project') {
    const slug = new URLSearchParams(location.search).get('p');
    const idx = PROJECTS.findIndex(p => p.slug === slug);
    const main = $('[data-project-root]');

    if (idx < 0) {
      document.title = 'Nirakar — Lost in the void';
      main.innerHTML = `<section class="lost"><p class="mono muted">404 · nothing here</p><h1 class="display">Formless</h1><p class="dim">This work hasn’t taken shape yet</p><p><a class="btn" href="index.html#index">Back to all work</a></p></section>`;
    } else {
      const p = PROJECTS[idx];
      const next = PROJECTS[(idx + 1) % PROJECTS.length];
      document.title = `${p.title} — Nirakar`;
      const metaDesc = document.createElement('meta');
      metaDesc.name = 'description'; metaDesc.content = p.summary;
      document.head.appendChild(metaDesc);

      const figure = (name, text) => `
        <figure>
          <div class="reveal-media zoomable" data-reveal-media data-full="${img(p.slug, name)}">
            <img src="${img(p.slug, name)}" alt="${esc(text || p.title)}" loading="lazy" decoding="async">
          </div>
          ${caption(text)}
        </figure>`;
      const videoFrame = (src, poster, label, autoplay) => autoplay ? `
        <div class="b-video is-playing">
          <div class="b-video__frame reveal-media" data-reveal-media>
            <video src="${file(p.slug, src)}" poster="${img(p.slug, poster)}" muted loop playsinline controls preload="none" data-autoloop aria-label="${esc(label || 'gameplay')}"></video>
          </div>
        </div>` : `
        <div class="b-video" data-video>
          <div class="b-video__frame reveal-media" data-reveal-media>
            <video src="${file(p.slug, src)}" poster="${img(p.slug, poster)}" playsinline preload="none"></video>
            <button class="b-video__play" type="button" aria-label="Play ${esc(label || 'video')}"><span>Play</span></button>
          </div>
        </div>`;

      // Website screenshots inside a browser window / phone you can scroll (data-lenis-prevent keeps smooth scroll out of them)
      const browserFrame = (src, url, small) => `
        <div class="bw${small ? ' bw--small' : ''}" data-reveal-media>
          <div class="bw__bar"><i></i><i></i><i></i><span class="mono">${esc(url || '')}</span></div>
          <div class="bw__view" data-lenis-prevent tabindex="0" aria-label="Screenshot of ${esc(url || p.title)}, scrollable">
            <img src="${img(p.slug, src)}" alt="Full-page screenshot of ${esc(url || p.title)}" loading="lazy" decoding="async">
          </div>
        </div>`;
      const phoneFrame = src => `
        <div class="ph" data-reveal-media>
          <div class="ph__view" data-lenis-prevent tabindex="0" aria-label="Phone screenshot, scrollable">
            <img src="${img(p.slug, src)}" alt="Phone layout of ${esc(p.title)}" loading="lazy" decoding="async">
          </div>
        </div>`;

      const blocks = (p.story || []).map(b => {
        switch (b.type) {
          case 'text':
            return `<section class="b-text"><h3 class="display">${esc(b.title || '')}</h3><div>${(b.body || []).map(t => `<p>${esc(t)}</p>`).join('')}</div></section>`;
          case 'image':
            return `<section class="b-image size-${b.size || 'wide'}">${figure(b.src, b.caption)}</section>`;
          case 'gallery':
            return `<section class="b-gallery"><div class="b-gallery__grid" style="--cols:${b.cols || 2}">${b.items.map(n => figure(n)).join('')}</div>${caption(b.caption)}</section>`;
          case 'video':
            return `<section class="b-video-wrap"><figure>${videoFrame(b.src, b.poster, b.caption, b.autoplay)}${caption(b.caption)}</figure></section>`;
          case 'reels':
            return `<section class="b-reels"><div class="b-reels__row">${b.items.map(r => `<figure>${videoFrame(r.src, r.poster, r.label)}${caption(r.label)}</figure>`).join('')}</div></section>`;
          case 'facts':
            return `<dl class="b-facts">${b.items.map(([k, v]) => `<div><dt class="mono">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
          case 'site':
            return `<section class="b-site"><div class="b-site__row">${browserFrame(b.desktop, b.url)}${b.mobile ? phoneFrame(b.mobile) : ''}</div>${caption(b.caption)}</section>`;
          case 'browsers':
            return `<section class="b-browsers"><div class="b-gallery__grid" style="--cols:${b.cols || 2}">${b.items.map(([src, url]) => browserFrame(src, url, true)).join('')}</div>${caption(b.caption)}</section>`;
          case 'quote':
            return `<blockquote class="b-quote">${esc(b.text)}</blockquote>`;
          default:
            return '';
        }
      }).join('');

      main.innerHTML = `
        <section class="p-hero">
          <div class="p-hero__top">
            <a class="back mono" href="index.html#index">← All work</a>
            <span class="p-hero__right">
              ${p.link ? `<a class="btn btn--small" href="${esc(p.link)}" target="_blank" rel="noopener">Visit site ↗</a>` : ''}
              <span class="p-hero__status mono">${esc(p.status)}</span>
            </span>
          </div>
          <h1 class="p-hero__title display">${esc(p.title)}</h1>
          <p class="p-hero__kicker">${esc(p.kicker)}</p>
          <dl class="p-meta">
            <div><dt class="mono">Role</dt><dd>${esc(p.role)}</dd></div>
            <div><dt class="mono">Crafts</dt><dd>${esc(p.disciplines.join(', '))}</dd></div>
            <div><dt class="mono">Tools</dt><dd>${esc((p.tools || []).join(', '))}</dd></div>
            <div><dt class="mono">${p.client ? 'Client' : 'Year'}</dt><dd>${esc(p.client || p.year)}</dd></div>
          </dl>
        </section>
        <div class="p-cover">
          ${p.coverVideo
            ? `<video src="${file(p.slug, p.coverVideo)}" poster="${img(p.slug, p.cover)}" muted loop playsinline autoplay preload="auto" aria-hidden="true"></video>`
            : `<img src="${img(p.slug, p.cover)}" alt="${esc(p.title)}">`}
        </div>
        <section class="p-summary"><p data-summary></p></section>
        <div class="story">${blocks}</div>
        <a class="next" href="${projectUrl(next)}">
          <span class="mono muted">Next</span>
          <h2 class="next__title display">${esc(next.title)}</h2>
          <span class="mono dim">${esc(next.disciplines.join(' · '))}</span>
        </a>`;

      setText($('[data-summary]'), p.summary);

      // Videos: click to play with controls; only one plays at a time
      $$('[data-video]').forEach(w => {
        const v = $('video', w);
        $('.b-video__play', w).addEventListener('click', () => {
          $$('[data-video] video').forEach(o => o !== v && o.pause());
          v.controls = true; v.play(); w.classList.add('is-playing');
        });
        v.addEventListener('play', () => $$('[data-video] video').forEach(o => o !== v && o.pause()));
      });
      const coverVid = $('.p-cover video');
      if (coverVid) loopObserver.observe(coverVid);
      $$('[data-autoloop]', main).forEach(v => loopObserver.observe(v));

      // Lightbox
      const lb = $('.lightbox');
      const lbImg = $('img', lb);
      const closeLb = () => { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); lenis && lenis.start(); };
      main.addEventListener('click', e => {
        const z = e.target.closest('.zoomable'); if (!z) return;
        lbImg.src = z.dataset.full; lbImg.alt = $('img', z).alt;
        lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false'); lenis && lenis.stop();
      });
      lb.addEventListener('click', closeLb);
      document.addEventListener('keydown', e => e.key === 'Escape' && closeLb());

      // Motion: one entrance on load, then media fades in as it arrives
      $$('img', main).forEach(i => !i.complete && i.addEventListener('load', queueRefresh, { once: true }));
      if (!reduce) {
        gsap.from(['.p-hero__top', '.p-hero__title', '.p-hero__kicker', '.p-meta', '.p-cover'], {
          autoAlpha: 0, y: RISE, stagger: 0.05, delay: entering ? 0.15 : 0, clearProps: 'opacity,visibility,transform',
        });
      }
      arrive($$('[data-reveal-media]', main));
    }
  }
})();
