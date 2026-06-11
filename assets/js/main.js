/* Gomes e Caputo Advogados - mecanicas da landing (padroes Almeida Escala Digital) */
(function () {
  'use strict';

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGSAP = typeof window.gsap !== 'undefined';
  var hasScrollTrigger = typeof window.ScrollTrigger !== 'undefined';
  var useGSAP = hasGSAP && hasScrollTrigger && !prefersReduced;

  if (!useGSAP) {
    document.documentElement.classList.add('reveal-immediate');
  } else {
    gsap.registerPlugin(ScrollTrigger);
  }

  /* ---------- 1. Header: scroll-linked exit + threshold reveal ---------- */
  var EXIT_ZONE = 220;            /* px antes do fim da hero onde acontece a saida */
  var UP_REVEAL_THRESHOLD = 60;   /* px acumulados de scroll-up para revelar */
  var DOWN_DELTA_THRESHOLD = 6;   /* px - ignora jitter de trackpad */

  var header = document.getElementById('siteHeader');
  var hero = document.querySelector('[data-hero]');
  var lastY = window.scrollY;
  var upAccum = 0;
  var belowHero = false;
  var BASE_TRANSITION = 'background-color 0.35s ease, color 0.35s ease, box-shadow 0.35s ease';

  function onHeaderScroll() {
    if (!header || !hero) return;
    if (document.body.classList.contains('menu-open')) { lastY = window.scrollY; return; }

    var y = window.scrollY;
    var heroH = hero.offsetHeight;
    var exitStart = heroH - EXIT_ZONE;

    header.classList.toggle('is-elevated', y > 8);
    header.classList.toggle('is-solid', y > heroH - 96);

    if (y <= exitStart) {
      /* Fase A0: dentro da hero, antes da zona de saida */
      header.style.transition = BASE_TRANSITION;
      header.style.transform = '';
      header.classList.remove('is-hidden');
      belowHero = false;
      upAccum = 0;
    } else if (y < heroH) {
      /* Fase A: saida proporcional ao scroll, sem transicao de transform */
      var progress = Math.min(1, Math.max(0, (y - exitStart) / EXIT_ZONE));
      header.style.transition = BASE_TRANSITION;
      header.style.transform = 'translateY(' + (-progress * 100) + '%)';
      header.classList.remove('is-hidden');
      belowHero = false;
      upAccum = 0;
    } else {
      /* Fase B: abaixo da hero - oculto ate scroll-up cumulativo */
      header.style.transform = '';
      header.style.transition = '';
      if (!belowHero) {
        belowHero = true;
        header.classList.add('is-hidden');
        upAccum = 0;
      }
      var delta = y - lastY;
      if (delta < 0) {
        upAccum += -delta;
        if (upAccum >= UP_REVEAL_THRESHOLD) header.classList.remove('is-hidden');
      } else if (delta > DOWN_DELTA_THRESHOLD) {
        upAccum = 0;
        header.classList.add('is-hidden');
      }
    }
    lastY = y;
  }
  window.addEventListener('scroll', onHeaderScroll, { passive: true });
  onHeaderScroll();

  /* ---------- 2. Menu mobile (splash clip-path) ---------- */
  var menuToggle = document.getElementById('menuToggle');
  var mobileMenu = document.getElementById('mobileMenu');

  function setMenu(open) {
    if (!mobileMenu || !menuToggle) return;
    document.body.classList.toggle('menu-open', open);
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    if (open && useGSAP) {
      gsap.fromTo('[data-menu-item]',
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, delay: 0.25, ease: 'power3.out' });
      gsap.fromTo('[data-menu-cta]',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, delay: 0.55, ease: 'power2.out' });
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      setMenu(!document.body.classList.contains('menu-open'));
    });
  }
  if (mobileMenu) {
    mobileMenu.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });
  }

  /* ---------- 3. Animacoes de entrada (GSAP + ScrollTrigger) ---------- */
  if (useGSAP) {
    gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.9 } })
      .to('[data-anim="hero-eyebrow"]', { opacity: 1, y: 0 })
      .to('[data-anim="hero-title"]', { opacity: 1, y: 0 }, '-=0.6')
      .to('[data-anim="hero-sub"]', { opacity: 1, y: 0 }, '-=0.55')
      .to('[data-anim="hero-cta"]', { opacity: 1, y: 0 }, '-=0.5')
      .to('[data-anim="hero-meta"]', { opacity: 1, y: 0 }, '-=0.45');

    function reveal(selector, vars) {
      gsap.utils.toArray(selector).forEach(function (el) {
        gsap.to(el, Object.assign({
          opacity: 1, x: 0, y: 0, scale: 1,
          duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
        }, vars || {}));
      });
    }

    reveal('[data-anim="about-image"]');
    reveal('[data-anim="about-text"]');
    reveal('[data-anim="section-title"]');
    reveal('[data-anim="diff-list"]');
    reveal('[data-anim="diff-quote"]');
    reveal('[data-anim="loc-info"]');
    reveal('[data-anim="loc-map"]');
    reveal('[data-anim="final-cta"]');

    [
      '[data-anim="cred-item"]',
      '[data-anim="service-row"]',
      '[data-anim="step-item"]',
      '[data-anim="faq-item"]',
    ].forEach(function (selector) {
      ScrollTrigger.batch(selector, {
        start: 'top 88%',
        once: true,
        onEnter: function (batch) {
          gsap.to(batch, { opacity: 1, x: 0, y: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out' });
        },
      });
    });
  }

  /* ---------- 4. Text Trace (cascata de caracteres) ---------- */
  var traceTargets = document.querySelectorAll('[data-anim="text-trace"]');
  traceTargets.forEach(function (el) {
    var hasInlineChildren = Array.prototype.some.call(el.childNodes, function (n) { return n.nodeType === 1; });
    if (hasInlineChildren) {
      console.warn('[text-trace] ignorado - elemento contem filhos inline:', el);
      return;
    }
    var traceColor = getComputedStyle(el).color;
    el.style.setProperty('--trace-color', traceColor);

    var rawText = el.textContent;
    el.textContent = '';
    var chars = [];
    rawText.split(/(\s+)/).forEach(function (tok) {
      if (tok.length === 0) return;
      if (/^\s+$/.test(tok)) {
        el.appendChild(document.createTextNode(tok));
        return;
      }
      var word = document.createElement('span');
      word.className = 'trace-word';
      Array.prototype.forEach.call(tok, function (ch) {
        var span = document.createElement('span');
        span.className = 'trace-char';
        span.textContent = ch;
        word.appendChild(span);
        chars.push(span);
      });
      el.appendChild(word);
    });
    if (chars.length === 0) return;

    var staggerMs = parseInt(el.dataset.traceStaggerMs, 10) || 35;
    var durationMs = parseInt(el.dataset.traceDurationMs, 10) || 600;
    if (prefersReduced) return;

    chars.forEach(function (c) { c.style.setProperty('--trace-duration', durationMs + 'ms'); });

    var triggered = false;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !triggered) {
          triggered = true;
          io.disconnect();
          chars.forEach(function (char, i) {
            char.style.setProperty('--trace-delay', i * staggerMs + 'ms');
            char.classList.add('is-animating');
          });
        }
      });
    }, { threshold: 0.1 });
    io.observe(el);
  });

  /* ---------- 5. FAQ accordion (apenas um aberto por vez) ---------- */
  var faqItems = document.querySelectorAll('#faqList details');
  faqItems.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (!d.open) return;
      faqItems.forEach(function (other) {
        if (other !== d && other.open) other.open = false;
      });
    });
  });

  /* ---------- 6. Sticky bar + WhatsApp FAB (visibilidade) ---------- */
  /* Sem GSAP no transform do FAB: o CSS controla (evita o bug de captura do translateY(120%)) */
  var stickyBar = document.getElementById('mobileStickyBar');
  var fab = document.getElementById('whatsappFab');
  function onStickyScroll() {
    var trigger = hero ? hero.offsetHeight * 0.55 : 320;
    var show = window.scrollY > trigger;
    if (stickyBar) stickyBar.classList.toggle('is-visible', show);
    if (fab) fab.classList.toggle('is-visible', show);
  }
  window.addEventListener('scroll', onStickyScroll, { passive: true });
  onStickyScroll();

  /* ---------- 7. WhatsApp mini-FAQ chat (desktop: hover na FAB + teaser) ---------- */
  var waWidget = document.getElementById('waWidget');
  var waFab = document.getElementById('whatsappFab');
  if (waWidget) {
    var waThread = document.getElementById('waThread');
    var waQuick = document.getElementById('waQuick');
    var waScroll = document.getElementById('waScroll');
    var waMsgs = [waWidget.dataset.msg1, waWidget.dataset.msg2, waWidget.dataset.msg3].filter(Boolean);
    var waWelcome = waMsgs.length ? waMsgs[Math.floor(Math.random() * waMsgs.length)] : 'Ola! Como posso ajudar?';
    var waReduced = prefersReduced;

    /* perguntas/respostas vem do proprio FAQ (fonte unica) */
    var waFaqs = [];
    Array.prototype.forEach.call(document.querySelectorAll('#faqList .faq-item'), function (it) {
      var q = it.querySelector('summary span');
      var a = it.querySelector('.faq-a p');
      if (q && a) waFaqs.push({ q: q.textContent.trim(), a: a.textContent.trim(), used: false });
    });
    /* fallback inline: se a pagina nao tem FAQ, le data-faqs (JSON) do widget */
    if (waFaqs.length === 0 && waWidget.dataset.faqs) {
      try {
        JSON.parse(waWidget.dataset.faqs).forEach(function (f) {
          if (f && f.q && f.a) waFaqs.push({ q: String(f.q), a: String(f.a), used: false });
        });
      } catch (e) { /* data-faqs invalido: ignora, chat degrada para saudacao + CTA */ }
    }

    function waScrollBottom() { if (waScroll) waScroll.scrollTop = waScroll.scrollHeight; }
    function waScrollToEl(el) {
      if (!waScroll || !el) return;
      var top = el.getBoundingClientRect().top - waScroll.getBoundingClientRect().top + waScroll.scrollTop;
      waScroll.scrollTop = Math.max(0, top - 8);
    }
    function waBubble(side, text) {
      var b = document.createElement('div');
      b.className = 'wa-bubble wa-bubble--' + side;
      b.textContent = text;
      if (waThread) waThread.appendChild(b);
      waScrollBottom();
      return b;
    }
    function waTypingBubble() {
      var b = document.createElement('div');
      b.className = 'wa-bubble wa-bubble--in wa-bubble--typing';
      b.innerHTML = '<span class="wa-dots"><span></span><span></span><span></span></span>';
      if (waThread) waThread.appendChild(b);
      waScrollBottom();
      return b;
    }
    function waSay(text, cb) {
      if (waReduced) { waBubble('in', text); if (cb) cb(); return; }
      var t = waTypingBubble();
      setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); waBubble('in', text); if (cb) cb(); }, 750);
    }
    function waRenderChips() {
      if (!waQuick) return;
      waQuick.innerHTML = '';
      var remaining = 0;
      waFaqs.forEach(function (f) {
        if (f.used) return;
        remaining++;
        var c = document.createElement('button');
        c.type = 'button';
        c.className = 'wa-chip';
        c.textContent = f.q;
        c.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          waPinned = true;
          f.used = true;
          var qb = waBubble('out', f.q);
          waQuick.innerHTML = '';
          waSay(f.a, function () { waRenderChips(); waScrollToEl(qb); });
        });
        waQuick.appendChild(c);
      });
      if (remaining === 0) {
        var p = document.createElement('p');
        p.className = 'wa-quick-end';
        p.textContent = waWidget.dataset.end || 'Fale com a gente no WhatsApp.';
        waQuick.appendChild(p);
      }
      waScrollBottom();
    }

    var waBuilt = false;
    function waBuildChat() { if (waBuilt) return; waBuilt = true; waSay(waWelcome, waRenderChips); }

    var waTeaser = document.getElementById('waTeaser');
    var waTeaserOpen = document.getElementById('waTeaserOpen');
    var waTeaserClose = document.getElementById('waTeaserClose');
    var waCanHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var waOverFab = false, waOverPanel = false, waCloseT = null, waDismissed = false, waPinned = false, waReady = false, waTimerStarted = false;
    var WA_TEASER_DELAY = parseInt(waWidget.dataset.teaserDelay, 10) || 10000;

    function waFabVisible() { return !waFab || waFab.classList.contains('is-visible'); }
    function waChatOpen() { return waWidget.classList.contains('is-open'); }
    function waSyncTeaser() {
      if (!waTeaser) return;
      if (waReady && !waDismissed && waFabVisible() && !waChatOpen()) waTeaser.classList.add('is-shown');
      else waTeaser.classList.remove('is-shown');
    }
    function waHideTeaser() { if (waTeaser) waTeaser.classList.remove('is-shown'); }
    function waStartTimer() {
      if (waTimerStarted || waDismissed || !waFabVisible()) return;
      waTimerStarted = true;
      setTimeout(function () { waReady = true; waSyncTeaser(); }, WA_TEASER_DELAY);
    }
    function waOpen() {
      if (waDismissed || !waFabVisible()) return;
      waReady = true;
      waHideTeaser();
      waWidget.classList.add('is-open');
      waBuildChat();
    }
    function waBackToTeaser() {
      waWidget.classList.remove('is-open');
      waPinned = false;
      waSyncTeaser();
    }
    function waDismiss() {
      waDismissed = true; waPinned = false;
      waWidget.classList.remove('is-open');
      waHideTeaser();
    }
    function waScheduleClose() {
      clearTimeout(waCloseT);
      waCloseT = setTimeout(function () {
        if (!waOverFab && !waOverPanel && !waPinned) waBackToTeaser();
      }, 260);
    }

    var waCloseBtn = document.getElementById('waClose');
    if (waCloseBtn) waCloseBtn.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); waDismiss(); });
    if (waTeaserOpen) waTeaserOpen.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); waPinned = true; waOpen(); });
    if (waTeaserClose) waTeaserClose.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); waDismiss(); });

    if (waCanHover) {
      if (waFab) {
        var waReopenT = null;
        waFab.addEventListener('pointerenter', function () {
          waOverFab = true;
          clearTimeout(waCloseT);
          if (waDismissed) {
            clearTimeout(waReopenT);
            waReopenT = setTimeout(function () { waDismissed = false; waOpen(); }, 600);
          } else {
            waOpen();
          }
        });
        waFab.addEventListener('pointerleave', function () {
          waOverFab = false;
          clearTimeout(waReopenT);
          waScheduleClose();
        });
      }
      waWidget.addEventListener('pointerenter', function () { waOverPanel = true; clearTimeout(waCloseT); });
      waWidget.addEventListener('pointerleave', function () { waOverPanel = false; waScheduleClose(); });
      document.addEventListener('click', function (e) {
        if (!waChatOpen()) return;
        if (waWidget.contains(e.target) || (waFab && waFab.contains(e.target)) || (waTeaser && waTeaser.contains(e.target))) return;
        waBackToTeaser();
      });
    }

    window.addEventListener('scroll', function () { waStartTimer(); waSyncTeaser(); }, { passive: true });
    waStartTimer();
    waSyncTeaser();
  }
})();
