/* ===== YOUR WORK: edit this list =====
   images: put files in an "images" folder, e.g. images: ['images/shot1.jpg', 'images/shot2.jpg']
   Leave images empty to show a placeholder. */
var PROJECTS = [
  { title: 'Storefront', type: 'E-commerce website', year: '2026', link: '', tags: ['UI/UX', 'Web design', 'E-commerce'], fitImages: true, imageTone: 'green',
    images: ['images/storefront-home.png', 'images/storefront-pricing.png'],
    desc: 'A modern storefront concept with a bold commerce landing page and clear, simple pricing plans. Designed to make launching an online shop feel approachable while giving growing businesses room to scale.' },
  { title: 'Mara Voss', type: 'Artist portfolio', year: '2025', link: '', tags: ['Art direction', 'Portfolio', 'Editorial'], fitImages: true, imageTone: 'warm', wideImages: [true, false],
    images: ['images/mara-voss-home.png', 'images/mara-voss-artwork.png'],
    desc: 'An editorial portfolio for visual artist Mara Voss, pairing expressive typography with a warm, minimal layout to showcase her paintings and exhibitions.' },
  { title: 'Noiré', type: 'Artist website', year: '2026', link: '', tags: ['Art direction', 'Music', 'Web design'], fitImages: true, imageTone: 'maroon',
    images: ['images/project3-hero.png', 'images/project3-story.png'],
    desc: 'A cinematic artist website built around a dark, intimate visual identity. The launch experience pairs dramatic typography and red-light art direction with a quieter story section for the album and creative message.' },
  { title: 'TRAFECO', type: 'Payroll management system', year: '2026', link: '', tags: ['UI/UX', 'Dashboard', 'Web app'], fitImages: true, imageTone: 'lightgreen',
    images: ['images/project4-login.png', 'images/project4-users.png'],
    desc: 'A payroll and employee management system designed for clear workflows across sign-in, employee records, roles, departments, account status, and administration.' },
  { title: 'Toyota Cagayan De Oro', type: 'Automotive gallery website', year: '2026', link: '', tags: ['Automotive', 'Gallery', 'Web design'], fitImages: true, imageTone: 'dark',
    images: ['images/project5-toyota-gallery.png', 'images/project5-toyota-lineup.png'],
    desc: 'A dark automotive showcase for Toyota Cagayan De Oro, featuring an interactive vehicle gallery and a lineup of Toyota models.' }
];

(function () {
  var $ = function (id) { return document.getElementById(id); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var N = PROJECTS.length, stage = $('stage'), counter = $('counter');

  if (!reduce && 'IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        entry.target.classList.toggle('is-visible', entry.isIntersecting);
      });
    }, { threshold: .12, rootMargin: '0px 0px -36px 0px' });
    document.querySelectorAll('.work .head, .work .controls, .about, .contact').forEach(function (element) {
      element.classList.add('scroll-reveal');
      revealObserver.observe(element);
    });
  }

  function media(p, i, k) {
    return p.images && p.images[k]
      ? '<img' + (p.fitImages ? ' class="fit' + (p.imageTone ? ' ' + p.imageTone : '') + '"' : '') + ' src="' + p.images[k] + '" alt="' + p.title + ' image ' + (k + 1) + '" draggable="false">'
      : '<div class="ph s' + ((i + k) % 3) + '"><span>' + p.title + '</span></div>';
  }

  // ---------- 3D carousel ----------
  var cards = PROJECTS.map(function (p, i) {
    var b = document.createElement('button');
    b.className = 'card'; b.setAttribute('aria-label', 'Open ' + p.title);
    b.innerHTML = '<div class="media">' + media(p, i, 0) + '</div><div class="meta"><h3>' + p.title + '</h3><p>' + p.type + ', ' + p.year + '</p></div>';
    b.addEventListener('click', function () { if (moved) return; if (i === Math.round(target)) openModal(i); else go(i); });
    stage.appendChild(b); return b;
  });
  var pos = 0, target = 0, moved = false, dragging = false, startX = 0, startT = 0, lastShown = -1;
  function step() { return Math.min(innerWidth * .34, 380); }
  function go(i) { target = clamp(i, 0, N - 1); }

  stage.addEventListener('pointerdown', function (e) { dragging = true; moved = false; startX = e.clientX; startT = target; stage.classList.add('drag'); });
  addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var dx = e.clientX - startX; if (Math.abs(dx) > 6) moved = true;
    target = clamp(startT - dx / step(), -.3, N - 1 + .3);
  });
  addEventListener('pointerup', function () {
    if (!dragging) return; dragging = false; stage.classList.remove('drag');
    target = clamp(Math.round(target), 0, N - 1); setTimeout(function () { moved = false; }, 0);
  });
  stage.addEventListener('wheel', function (e) {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); target = clamp(target + e.deltaX / 400, 0, N - 1); clearTimeout(stage._w); stage._w = setTimeout(function () { target = Math.round(target); }, 120); }
  }, { passive: false });
  $('prev').onclick = function () { go(Math.round(target) - 1); };
  $('next').onclick = function () { go(Math.round(target) + 1); };
  addEventListener('keydown', function (e) {
    if (!$('modal').hidden) { if (e.key === 'Escape') closeModal(); if (e.key === 'ArrowRight') showModal(cur + 1); if (e.key === 'ArrowLeft') showModal(cur - 1); return; }
    var r = stage.getBoundingClientRect(); if (r.top > innerHeight || r.bottom < 0) return;
    if (e.key === 'ArrowRight') go(Math.round(target) + 1); if (e.key === 'ArrowLeft') go(Math.round(target) - 1);
  });

  function layout() {
    pos += (target - pos) * (reduce ? 1 : .11);
    var s = step();
    cards.forEach(function (c, i) {
      var d = i - pos, a = Math.abs(d);
      c.style.transform = 'translate(-50%,-50%) translateX(' + d * s + 'px) translateZ(' + (-a * 280) + 'px) rotateY(' + (-d * 36) + 'deg)';
      c.style.opacity = clamp(1.25 - a * .38, 0, 1);
      c.style.zIndex = 100 - Math.round(a * 10);
      c.style.pointerEvents = a < 2.6 ? 'auto' : 'none';
      c.tabIndex = a < .5 ? 0 : -1;
    });
    var shown = clamp(Math.round(pos), 0, N - 1);
    if (shown !== lastShown) { counter.textContent = (shown + 1) + ' / ' + N; lastShown = shown; }
  }

  // ---------- Project detail ----------
  var modal = $('modal'), cur = 0, opener = null;
  function showModal(i) {
    cur = (i + N) % N; var p = PROJECTS[cur];
    $('m-meta').textContent = p.type + ', ' + p.year; $('m-title').textContent = p.title; $('m-desc').textContent = p.desc;
    $('m-tags').innerHTML = p.tags.map(function (t) { return '<span>' + t + '</span>'; }).join('');
    $('m-link').href = p.link || '#';
    $('m-link').hidden = !p.link || p.link === '#';
    var n = Math.max(2, (p.images || []).length), g = '';
    for (var k = 0; k < n; k++) {
      var wide = p.wideImages ? p.wideImages[k] : p.fitImages;
      g += '<div class="media' + (wide ? ' wide' : '') + '">' + media(p, cur, k) + '</div>';
    }
    $('m-gallery').innerHTML = g; $('m-gallery').scrollTop = 0; target = cur;
  }
  function openModal(i) { opener = document.activeElement; showModal(i); modal.hidden = false; document.body.style.overflow = 'hidden'; requestAnimationFrame(function () { modal.classList.add('show'); }); $('close').focus(); }
  function closeModal() { modal.classList.remove('show'); document.body.style.overflow = ''; setTimeout(function () { modal.hidden = true; }, reduce ? 0 : 350); if (opener) opener.focus(); }
  $('close').onclick = closeModal; $('m-prev').onclick = function () { showModal(cur - 1); }; $('m-next').onclick = function () { showModal(cur + 1); };
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });

  function frame() {
    layout();
    requestAnimationFrame(frame);
  }
  frame();
})();
