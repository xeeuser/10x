/* ═══════════════════════════════════════════════════════════
   AUXANO STUDIO — APP.JS  (v2.0 — 10X Upgrade)
   Three.js Hero · Custom Cursor · Loader · Scroll Reveal
   Testimonials · Portfolio Filter · FAQ · Form Validation
   Counters · Pricing Toggle · Magnetic Buttons · Parallax
═══════════════════════════════════════════════════════════ */

'use strict';

/* ─── UTILITY ────────────────────────────────────────────── */
const qs  = (s, p = document) => p.querySelector(s);
const qsa = (s, p = document) => [...p.querySelectorAll(s)];
const on  = (el, ev, fn, opt) => el && el.addEventListener(ev, fn, opt);
const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
const lerp  = (a, b, t) => a + (b - a) * t;

/* ─── LOADER ─────────────────────────────────────────────── */
(function initLoader() {
  const loader  = qs('#loader');
  const bar     = qs('#loader-bar');
  const pct     = qs('#loader-pct');
  if (!loader) return;

  let progress = 0;
  const target = { v: 0 };
  const speed  = [8, 5, 12, 9, 7, 15];
  let si = 0;

  const tick = setInterval(() => {
    const step = speed[si % speed.length];
    si++;
    target.v = Math.min(target.v + step, 100);
    progress = lerp(progress, target.v, 0.12);

    const p = Math.floor(progress);
    bar.style.width  = p + '%';
    pct.textContent  = p + '%';

    if (target.v >= 100 && p >= 97) {
      clearInterval(tick);
      setTimeout(() => {
        loader.classList.add('done');
        document.body.classList.add('loaded');
        initReveal();
      }, 400);
    }
  }, 60);
})();

/* ─── SCROLL PROGRESS BAR ────────────────────────────────── */
(function initScrollProgress() {
  const bar = qs('#scroll-progress');
  if (!bar) return;
  on(window, 'scroll', () => {
    const scrollTop = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (scrollTop / docH * 100) + '%';
  }, { passive: true });
})();

/* ─── FOOTER YEAR ────────────────────────────────────────── */
(function setYear() {
  qsa('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
})();

/* ─── CUSTOM CURSOR ──────────────────────────────────────── */
(function initCursor() {
  const dot  = qs('#cursor-dot');
  const ring = qs('#cursor-ring');
  if (!dot || !ring || window.matchMedia('(hover:none)').matches) return;

  let mx = -100, my = -100, rx = -100, ry = -100;

  on(document, 'mousemove', e => { mx = e.clientX; my = e.clientY; });
  on(document, 'mouseleave', () => { dot.classList.add('hide'); ring.classList.add('hide'); });
  on(document, 'mouseenter', () => { dot.classList.remove('hide'); ring.classList.remove('hide'); });

  const hoverEls = 'a, button, .pfilt, .faq-q, .tc-item, .svc-link, .port-link, .ts-btn, .cs-btn, .tctl-btn, .t-dot, .btn-price, .ptog-switch';
  on(document, 'mouseover', e => {
    if (e.target.closest(hoverEls)) ring.classList.add('expand');
  });
  on(document, 'mouseout', e => {
    if (e.target.closest(hoverEls)) ring.classList.remove('expand');
  });

  (function loop() {
    dot.style.left  = mx + 'px';
    dot.style.top   = my + 'px';
    rx = lerp(rx, mx, 0.12);
    ry = lerp(ry, my, 0.12);
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(loop);
  })();
})();

/* ─── NAVBAR ─────────────────────────────────────────────── */
(function initNavbar() {
  const navbar = qs('#navbar');
  const ham    = qs('#hamburger');
  const menu   = qs('#nav-menu');
  if (!navbar) return;

  on(window, 'scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  on(ham, 'click', () => {
    const open = menu.classList.toggle('open');
    ham.classList.toggle('open', open);
    ham.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // Close on nav-link click
  qsa('.nav-link').forEach(link => {
    on(link, 'click', () => {
      menu.classList.remove('open');
      ham.classList.remove('open');
      ham.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  on(document, 'click', e => {
    if (menu.classList.contains('open') && !menu.contains(e.target) && !ham.contains(e.target)) {
      menu.classList.remove('open');
      ham.classList.remove('open');
      ham.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });

  // Active nav link on scroll
  const sections = qsa('section[id]');
  on(window, 'scroll', () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(sec => {
      const top    = sec.offsetTop;
      const height = sec.offsetHeight;
      const id     = sec.getAttribute('id');
      const link   = qs(`.nav-link[data-section="${id}"]`);
      if (link) link.classList.toggle('active', scrollY >= top && scrollY < top + height);
    });
  }, { passive: true });
})();

/* ─── THREE.JS HERO ──────────────────────────────────────── */
(function initHeroCanvas() {
  const canvas = qs('#hero-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, canvas.offsetWidth / canvas.offsetHeight, 0.1, 1000);
  camera.position.set(0, 0, 4.5);

  // Lights
  scene.add(new THREE.AmbientLight(0x2a6be8, 0.5));
  const dLight = new THREE.DirectionalLight(0x00d4ff, 1);
  dLight.position.set(5, 5, 5);
  scene.add(dLight);
  const pLight = new THREE.PointLight(0x6bbaec, 1.5, 10);
  pLight.position.set(-3, 3, 3);
  scene.add(pLight);

  // Core sphere
  const coreMat  = new THREE.MeshPhongMaterial({ color: 0x2a6be8, wireframe: true, opacity: .35, transparent: true });
  const coreMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6, 3), coreMat);
  scene.add(coreMesh);

  // Outer shell
  const shellMat  = new THREE.MeshPhongMaterial({ color: 0x00d4ff, wireframe: true, opacity: .15, transparent: true });
  const shellMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(2.1, 2), shellMat);
  scene.add(shellMesh);

  // Inner glow sphere
  const innerMat  = new THREE.MeshPhongMaterial({ color: 0x4a8ef0, wireframe: true, opacity: .2, transparent: true });
  const innerMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 2), innerMat);
  scene.add(innerMesh);

  // Orbit rings
  const makeRing = (r, color, opa, axis) => {
    const g = new THREE.TorusGeometry(r, 0.006, 12, 120);
    const m = new THREE.MeshPhongMaterial({ color, opacity: opa, transparent: true });
    const mesh = new THREE.Mesh(g, m);
    if (axis === 'x') mesh.rotation.x = Math.PI / 2;
    if (axis === 'xy') { mesh.rotation.x = Math.PI / 3; mesh.rotation.z = Math.PI / 5; }
    if (axis === 'xz') { mesh.rotation.x = Math.PI / 6; mesh.rotation.y = Math.PI / 3; }
    scene.add(mesh);
    return mesh;
  };
  const ring1 = makeRing(2.6, 0x00d4ff, .6, 'x');
  const ring2 = makeRing(2.3, 0x2a6be8, .4, 'xy');
  const ring3 = makeRing(2.0, 0x6bbaec, .3, 'xz');

  // Particles
  const PARTICLES = 700;
  const positions = new Float32Array(PARTICLES * 3);
  for (let i = 0; i < PARTICLES * 3; i++) positions[i] = (Math.random() - .5) * 12;
  const ptGeo = new THREE.BufferGeometry();
  ptGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const ptMat = new THREE.PointsMaterial({ color: 0x6bbaec, size: .025, transparent: true, opacity: .7 });
  scene.add(new THREE.Points(ptGeo, ptMat));

  // Nodes (floating dots)
  const nodes = [];
  for (let i = 0; i < 12; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi   = Math.random() * Math.PI;
    const r     = 1.5 + Math.random() * 0.8;
    const pos   = new THREE.Vector3(
      r * Math.sin(phi) * Math.cos(theta),
      r * Math.sin(phi) * Math.sin(theta),
      r * Math.cos(phi)
    );
    const g = new THREE.SphereGeometry(0.04, 8, 8);
    const m = new THREE.MeshPhongMaterial({ color: 0x00d4ff, emissive: 0x00d4ff, emissiveIntensity: .5 });
    const mesh = new THREE.Mesh(g, m);
    mesh.position.copy(pos);
    scene.add(mesh);
    nodes.push({ mesh, speed: 0.3 + Math.random() * 0.6, offset: Math.random() * Math.PI * 2 });
  }

  // Mouse parallax
  let targetX = 0, targetY = 0, currX = 0, currY = 0;
  on(document, 'mousemove', e => {
    targetX = (e.clientX / window.innerWidth  - .5) * 0.8;
    targetY = (e.clientY / window.innerHeight - .5) * 0.5;
  });

  // Resize
  on(window, 'resize', () => {
    const w = canvas.offsetWidth, h = canvas.offsetHeight;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }, { passive: true });

  // Animate
  let t = 0;
  (function animate() {
    requestAnimationFrame(animate);
    t += 0.006;

    currX = lerp(currX, targetX, 0.05);
    currY = lerp(currY, targetY, 0.05);

    coreMesh.rotation.x   = t * 0.18 + currY * 0.3;
    coreMesh.rotation.y   = t * 0.22 + currX * 0.4;
    shellMesh.rotation.x  = -t * 0.12;
    shellMesh.rotation.y  = t * 0.16;
    innerMesh.rotation.x  = t * 0.25;
    innerMesh.rotation.z  = t * 0.20;

    ring1.rotation.z = t * 0.3;
    ring2.rotation.x = t * 0.2 + Math.PI / 3;
    ring3.rotation.y = t * 0.25;

    nodes.forEach(n => {
      n.mesh.position.y += Math.sin(t * n.speed + n.offset) * 0.002;
    });

    // Pulse opacity
    coreMat.opacity  = 0.25 + Math.sin(t * 0.8) * 0.1;
    shellMat.opacity = 0.1  + Math.sin(t * 0.5 + 1) * 0.05;

    camera.position.x = currX * 0.5;
    camera.position.y = -currY * 0.5;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
  })();
})();

/* ─── REVEAL ON SCROLL ───────────────────────────────────── */
function initReveal() {
  const els = qsa('.reveal-fade, .reveal-up');
  if (!els.length) return;

  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('revealed'));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach(el => io.observe(el));
}

/* ─── COUNTERS ───────────────────────────────────────────── */
(function initCounters() {
  const counters = qsa('.counter');
  if (!counters.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = +el.dataset.target;
      const dur    = 1800;
      const step   = target / (dur / 16);
      let current  = 0;

      const tick = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(tick); }
        el.textContent = Math.floor(current);
      }, 16);

      io.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => io.observe(c));
})();

/* ─── TYPEWRITER ─────────────────────────────────────────── */
(function initTypewriter() {
  const el = qs('#typewriter-target');
  if (!el) return;

  const words = ['Digital Excellence', 'Web Experiences', 'Mobile Apps', 'AI Solutions', 'SaaS Products', 'Bold Ideas'];
  let wi = 0, ci = 0, deleting = false;

  const type = () => {
    const word = words[wi];
    if (!deleting) {
      ci++;
      el.textContent = word.slice(0, ci);
      if (ci === word.length) { deleting = true; setTimeout(type, 2200); return; }
    } else {
      ci--;
      el.textContent = word.slice(0, ci);
      if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; }
    }
    setTimeout(type, deleting ? 60 : 100);
  };

  setTimeout(type, 1200);
})();

/* ─── PORTFOLIO FILTER ───────────────────────────────────── */
(function initPortfolioFilter() {
  const btns  = qsa('.pfilt');
  const cards = qsa('.port-card');
  if (!btns.length) return;

  btns.forEach(btn => {
    on(btn, 'click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      cards.forEach(card => {
        const cat    = card.dataset.cat;
        const show   = filter === 'all' || cat === filter;
        card.classList.toggle('hidden', !show);
        card.style.animation = show ? 'none' : '';
        if (show) {
          card.style.opacity = '0';
          card.style.transform = 'translateY(30px)';
          setTimeout(() => {
            card.style.transition = 'opacity .45s ease, transform .45s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 20);
        }
      });
    });
  });
})();

/* ─── TESTIMONIALS SLIDER ────────────────────────────────── */
(function initTestimonials() {
  const track    = qs('#testi-track');
  const prevBtn  = qs('#testi-prev');
  const nextBtn  = qs('#testi-next');
  const dotsWrap = qs('#testi-dots');
  if (!track) return;

  const cards     = qsa('.testi-card', track);
  const total     = cards.length;
  let current     = 0;
  let autoTimer;

  // Determine visible cards count
  const getVisible = () => window.innerWidth >= 900 ? 3 : window.innerWidth >= 600 ? 2 : 1;

  // Build dots
  const buildDots = () => {
    dotsWrap.innerHTML = '';
    const visible = getVisible();
    const numDots = Math.max(1, total - visible + 1);
    for (let i = 0; i < numDots; i++) {
      const d = document.createElement('button');
      d.className = 't-dot' + (i === 0 ? ' active' : '');
      d.setAttribute('aria-label', `Testimonial ${i + 1}`);
      on(d, 'click', () => goTo(i));
      dotsWrap.appendChild(d);
    }
  };

  const goTo = (idx) => {
    const visible = getVisible();
    const maxIdx  = Math.max(0, total - visible);
    current = clamp(idx, 0, maxIdx);
    const cardW = cards[0].offsetWidth;
    const gap   = 24;
    track.style.transform = `translateX(-${current * (cardW + gap)}px)`;
    qsa('.t-dot', dotsWrap).forEach((d, i) => d.classList.toggle('active', i === current));
  };

  const advance = () => {
    const visible = getVisible();
    goTo(current + 1 >= total - visible + 1 ? 0 : current + 1);
  };

  const startAuto = () => { stopAuto(); autoTimer = setInterval(advance, 5000); };
  const stopAuto  = () => clearInterval(autoTimer);

  on(prevBtn, 'click', () => { goTo(current - 1 < 0 ? Math.max(0, total - getVisible()) : current - 1); startAuto(); });
  on(nextBtn, 'click', () => { advance(); startAuto(); });
  on(track, 'mouseenter', stopAuto);
  on(track, 'mouseleave', startAuto);

  // Touch swipe
  let touchX = 0;
  on(track, 'touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  on(track, 'touchend', e => {
    const diff = touchX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) { diff > 0 ? advance() : goTo(current - 1); }
    startAuto();
  }, { passive: true });

  // Keyboard
  on(document, 'keydown', e => {
    if (e.key === 'ArrowLeft')  goTo(current - 1);
    if (e.key === 'ArrowRight') advance();
  });

  on(window, 'resize', () => { buildDots(); goTo(current); }, { passive: true });

  buildDots();
  startAuto();
})();

/* ─── PRICING TOGGLE ─────────────────────────────────────── */
(function initPricingToggle() {
  const toggle     = qs('#ptog-switch');
  const lblMonthly = qs('#ptog-monthly');
  const lblProject = qs('#ptog-project');
  if (!toggle) return;

  const monthly = [
    { id: 'p0-amt', per: 'p0-per', mAmt: '4,999',   mPer: '/month',   pAmt: '24,999',  pPer: ' (fixed)' },
    { id: 'p1-amt', per: 'p1-per', mAmt: '14,999',  mPer: '/month',   pAmt: '74,999',  pPer: ' (fixed)' },
    { id: 'p2-amt', per: 'p2-per', mAmt: 'Custom',  mPer: '',         pAmt: 'Custom',  pPer: '' },
  ];

  let isProject = false;

  const update = () => {
    toggle.classList.toggle('on', isProject);
    toggle.setAttribute('aria-checked', isProject);
    lblMonthly.dataset.active = !isProject;
    lblProject.dataset.active =  isProject;
    monthly.forEach(p => {
      const amtEl = qs('#' + p.id);
      const perEl = qs('#' + p.per);
      if (amtEl) amtEl.textContent = isProject ? p.pAmt : p.mAmt;
      if (perEl) perEl.textContent = isProject ? p.pPer : p.mPer;
    });
  };

  on(toggle, 'click', () => { isProject = !isProject; update(); });
  on(lblMonthly, 'click', () => { isProject = false; update(); });
  on(lblProject, 'click', () => { isProject = true;  update(); });
  on(toggle, 'keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); isProject = !isProject; update(); } });
})();

/* ─── FAQ ACCORDION ──────────────────────────────────────── */
(function initFAQ() {
  const items = qsa('.faq-item');
  if (!items.length) return;

  items.forEach(item => {
    const btn = qs('.faq-q', item);
    const ans = qs('.faq-a', item);
    if (!btn || !ans) return;

    on(btn, 'click', () => {
      const open = item.classList.contains('open');
      // Close all
      items.forEach(i => {
        i.classList.remove('open');
        const a = qs('.faq-a', i);
        const b = qs('.faq-q', i);
        if (a) a.style.maxHeight = '0';
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      // Toggle current
      if (!open) {
        item.classList.add('open');
        ans.style.maxHeight = ans.scrollHeight + 'px';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();

/* ─── CONTACT FORM ───────────────────────────────────────── */
(function initContactForm() {
  const form    = qs('#contact-form');
  const submit  = qs('#btn-submit');
  const success = qs('#cf-success');
  if (!form) return;

  const validate = () => {
    let ok = true;

    const fields = [
      { id: 'cf-name',    errId: 'err-name',    msg: 'Please enter your name.',            min: 2 },
      { id: 'cf-email',   errId: 'err-email',   msg: 'Please enter a valid email address.', email: true },
      { id: 'cf-service', errId: 'err-service', msg: 'Please select a service.' },
      { id: 'cf-message', errId: 'err-message', msg: 'Please describe your project (min 20 characters).', min: 20 },
    ];

    fields.forEach(f => {
      const input = qs('#' + f.id, form);
      const err   = qs('#' + f.errId, form);
      if (!input || !err) return;

      let valid = true;
      const val = input.value.trim();

      if (!val) valid = false;
      else if (f.min && val.length < f.min) valid = false;
      else if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) valid = false;

      input.classList.toggle('error', !valid);
      err.textContent = valid ? '' : f.msg;
      err.classList.toggle('show', !valid);
      if (!valid) ok = false;
    });

    return ok;
  };

  // Real-time validation
  qsa('input, select, textarea', form).forEach(el => {
    on(el, 'input',  () => { el.classList.remove('error'); });
    on(el, 'change', () => { el.classList.remove('error'); });
  });

  on(form, 'submit', e => {
    e.preventDefault();
    if (!validate()) return;

    // Simulate submission
    const btnText    = qs('.bs-text',    submit);
    const btnLoading = qs('.bs-loading', submit);
    const btnIcon    = qs('.bs-icon',    submit);

    submit.disabled = true;
    if (btnText)    btnText.style.display    = 'none';
    if (btnLoading) btnLoading.style.display = 'inline-flex';
    if (btnIcon)    btnIcon.style.display    = 'none';

    setTimeout(() => {
      submit.disabled = false;
      if (btnText)    btnText.style.display    = '';
      if (btnLoading) btnLoading.style.display = 'none';
      if (btnIcon)    btnIcon.style.display    = '';
      if (success) success.style.display = 'flex';
      form.reset();
      qsa('.cf-err', form).forEach(e => e.classList.remove('show'));
      qsa('input, select, textarea', form).forEach(el => el.classList.remove('error'));

      setTimeout(() => { if (success) success.style.display = 'none'; }, 6000);
    }, 1800);
  });
})();

/* ─── MAGNETIC BUTTONS ───────────────────────────────────── */
(function initMagneticButtons() {
  if (window.matchMedia('(hover:none)').matches) return;

  qsa('.magnetic').forEach(el => {
    const strength = 0.4;

    on(el, 'mousemove', e => {
      const rect = el.getBoundingClientRect();
      const cx   = rect.left + rect.width  / 2;
      const cy   = rect.top  + rect.height / 2;
      const dx   = (e.clientX - cx) * strength;
      const dy   = (e.clientY - cy) * strength;
      el.style.transform = `translate(${dx}px, ${dy}px)`;
    });

    on(el, 'mouseleave', () => {
      el.style.transform = '';
    });
  });
})();

/* ─── SCROLL TO TOP ──────────────────────────────────────── */
(function initScrollTop() {
  const btn = qs('#scroll-top-btn');
  if (!btn) return;

  on(window, 'scroll', () => {
    btn.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });

  on(btn, 'click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ─── 3D CUBE PAUSE ON HOVER ─────────────────────────────── */
(function initCubePause() {
  const cube = qs('#cube3d');
  if (!cube) return;
  on(cube, 'mouseenter', () => cube.style.animationPlayState = 'paused');
  on(cube, 'mouseleave', () => cube.style.animationPlayState = 'running');
})();

/* ─── SMOOTH ANCHOR SCROLLING ────────────────────────────── */
(function initSmoothScroll() {
  on(document, 'click', e => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const target = qs(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
})();

/* ─── PROCESS LINE ANIMATION ─────────────────────────────── */
(function initProcessLine() {
  const line = qs('.process-line');
  if (!line) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        line.style.transform = 'scaleX(1)';
        io.unobserve(line);
      }
    });
  }, { threshold: 0.3 });
  io.observe(line);
})();

/* ─── TECH CARD STAGGER ──────────────────────────────────── */
(function initTechHover() {
  qsa('.tc-item').forEach((item, i) => {
    item.style.transitionDelay = (i * 0.03) + 's';
  });
})();

/* ─── PARALLAX HERO CONTENT ──────────────────────────────── */
(function initParallax() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const hero = qs('.hero-content');
  if (!hero) return;
  on(window, 'scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      hero.style.transform = `translateY(${y * 0.25}px)`;
      hero.style.opacity   = 1 - (y / window.innerHeight * 1.2);
    }
  }, { passive: true });
})();

/* ─── SERVICE CARD TILT ──────────────────────────────────── */
(function initCardTilt() {
  if (window.matchMedia('(hover:none)').matches) return;

  const cards = qsa('.svc-card, .why-card, .team-card');
  cards.forEach(card => {
    on(card, 'mousemove', e => {
      const rect = card.getBoundingClientRect();
      const cx   = rect.left + rect.width  / 2;
      const cy   = rect.top  + rect.height / 2;
      const rx   = ((e.clientY - cy) / (rect.height / 2)) * -6;
      const ry   = ((e.clientX - cx) / (rect.width  / 2)) *  6;
      card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });
    on(card, 'mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

/* ─── PORTFOLIO CARD HOVER GLOW ──────────────────────────── */
(function initPortGlow() {
  if (window.matchMedia('(hover:none)').matches) return;

  qsa('.port-card').forEach(card => {
    on(card, 'mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1);
      const y = ((e.clientY - rect.top ) / rect.height * 100).toFixed(1);
      card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(0,212,255,0.07), rgba(255,255,255,0.03))`;
    });
    on(card, 'mouseleave', () => {
      card.style.background = '';
    });
  });
})();

/* ─── STATS BAND PARALLAX ────────────────────────────────── */
(function initStatsBandGlow() {
  const statItems = qsa('.stat-item');
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        statItems.forEach((el, i) => {
          setTimeout(() => el.style.opacity = '1', i * 150);
        });
        io.disconnect();
      }
    });
  }, { threshold: 0.5 });
  if (statItems[0]) io.observe(statItems[0]);
})();

/* ─── NOISE TEXTURE MOVEMENT ─────────────────────────────── */
(function initNoiseParallax() {
  const noise = qs('.hero-noise');
  if (!noise || window.matchMedia('(hover:none)').matches) return;
  on(document, 'mousemove', e => {
    const x = (e.clientX / window.innerWidth  - .5) * 20;
    const y = (e.clientY / window.innerHeight - .5) * 20;
    noise.style.transform = `translate(${x}px, ${y}px) scale(1.1)`;
  });
})();

/* ─── SECTION ENTRY GLOW ─────────────────────────────────── */
(function initSectionGlow() {
  const sections = qsa('.section');
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.style.transition = 'box-shadow 0.6s ease';
    });
  }, { threshold: 0.1 });
  sections.forEach(s => io.observe(s));
})();

/* ─── TOOLTIP ON SKILL TAGS ──────────────────────────────── */
(function initTagTooltips() {
  // Provide hover feedback on skill tags via title attributes already in HTML
  qsa('.tc-item').forEach(item => {
    const name = item.querySelector('span:last-child');
    if (name) item.setAttribute('title', name.textContent);
  });
})();

/* ─── INIT ALL ───────────────────────────────────────────── */
on(document, 'DOMContentLoaded', () => {
  // Polyfill for IntersectionObserver
  if (!('IntersectionObserver' in window)) {
    qsa('.reveal-fade, .reveal-up').forEach(el => el.classList.add('revealed'));
  }

  // Safari 100vh fix
  const setVh = () => document.documentElement.style.setProperty('--vh', (window.innerHeight * .01) + 'px');
  setVh();
  on(window, 'resize', setVh, { passive: true });

  // Prevent flash of unstyled content
  document.documentElement.style.visibility = 'visible';
});

/* ─── PAGE VISIBILITY ────────────────────────────────────── */
on(document, 'visibilitychange', () => {
  // Pause animations when tab is hidden for performance
  if (document.hidden) {
    const cube = qs('#cube3d');
    if (cube) cube.style.animationPlayState = 'paused';
  } else {
    const cube = qs('#cube3d');
    if (cube) cube.style.animationPlayState = 'running';
  }
});
