/* SEASONAL:christmas
   Self-expiring holiday layer. Active through Jan 1, 2027 (US Eastern).
   Preview any time with ?season=christmas. Rollback: delete this file and the one tagged loader line. */
(function () {
  'use strict';
  if (window.self !== window.top) return;
  var forced = /[?&]season=christmas(&|$)/.test(location.search);
  var day;
  try { day = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); }
  catch (e) { day = new Date().toISOString().slice(0, 10); }
  if (!forced && !(day >= '2026-12-04' && day <= '2027-01-01')) return;
  var hero = document.querySelector('.hero');
  if (!hero || document.getElementById('sx-xmas-style')) return;
  var scene = document.createElement('div'); scene.id = 'sx-scene'; hero.parentNode.insertBefore(scene, hero); scene.appendChild(hero);
  function tidy() { var after = scene.nextSibling; [].slice.call(scene.children).forEach(function (el) { if (el !== hero && el.id !== 'ss-player' && !el.hasAttribute('data-sx') && el.tagName !== 'SCRIPT') scene.parentNode.insertBefore(el, after); }); }
  new MutationObserver(tidy).observe(scene, { childList: true });
  function add(css) { var s = document.createElement('style'); s.id = 'sx-xmas-style'; s.textContent = css; document.head.appendChild(s); }
  function drift(n, make, step, draw) {
    var c = document.createElement('canvas'); c.className = 'sx-fx'; c.setAttribute('aria-hidden', 'true'); c.setAttribute('data-sx', ''); scene.appendChild(c);
    var x = c.getContext('2d'), w, h, p = [], on = true;
    function size() { w = c.width = scene.clientWidth; h = c.height = scene.clientHeight; p = []; var k = Math.round(n * Math.min(1, w / 1100) + 14); for (var i = 0; i < k; i++) p.push(make(w, h)); paint(); }
    function paint() { x.clearRect(0, 0, w, h); p.forEach(function (f) { draw(x, f); }); }
    function tick() { if (on) { p.forEach(function (f) { step(f, w, h); }); paint(); } requestAnimationFrame(tick); }
    size(); window.addEventListener('resize', size); if ('ResizeObserver' in window) new ResizeObserver(function () { if (scene.clientHeight !== h) size(); }).observe(scene);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { on = e[0].isIntersecting; }).observe(scene);
    if (!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) requestAnimationFrame(tick);
  }
  function lights(cols) {
    var s = '<svg viewBox="0 0 1600 70" preserveAspectRatio="xMidYMin slice" aria-hidden="true">', wire = 'M0 8', b = '';
    for (var i = 0; i < 10; i++) { var a = i * 160; wire += ' Q' + (a + 80) + ' 52 ' + (a + 160) + ' 8';
      [0.2, 0.4, 0.6, 0.8].forEach(function (t, j) { var y = 8 + 88 * t * (1 - t), col = cols[(i * 4 + j) % cols.length];
        b += '<ellipse class="sx-b sx-b' + (j % 3) + '" cx="' + (a + 160 * t) + '" cy="' + (y + 8) + '" rx="4" ry="7" fill="' + col + '" style="color:' + col + '"/>'; }); }
    var d = document.createElement('div'); d.className = 'sx-lights'; d.innerHTML = s + '<path d="' + wire + '" fill="none" stroke="rgba(207,220,239,.45)" stroke-width="1.5"/>' + b + '</svg>'; return d;
  }
  var LIGHTCSS = '#sx-scene{position:relative;overflow:hidden}#sx-scene>#ss-player{position:relative;z-index:3;background:transparent!important}@media(max-width:900px){#sx-scene>#ss-player{margin-left:1rem;margin-right:1rem}}' +
    '.sx-fx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}' +
    '.sx-lights{position:absolute;left:0;right:0;height:70px;overflow:hidden;pointer-events:none;z-index:2}.sx-lights svg{width:100%;height:70px;min-width:900px}' +
    '.sx-b{filter:drop-shadow(0 0 6px currentColor)}@media (prefers-reduced-motion:no-preference){.sx-b{animation:sxg 3.2s ease-in-out infinite}.sx-b1{animation-delay:1.1s}.sx-b2{animation-delay:2.2s}}@keyframes sxg{50%{opacity:.45}}';

  add(LIGHTCSS +
    '#sx-scene{padding-bottom:3rem}#sx-scene>.hero{position:relative}#sx-scene::after{content:"";position:absolute;inset:0;pointer-events:none;z-index:0;background:radial-gradient(ellipse at 20% 85%,rgba(212,140,70,.22),transparent 45%),radial-gradient(ellipse at 82% 70%,rgba(140,40,40,.20),transparent 45%),radial-gradient(ellipse at 50% 100%,rgba(212,168,120,.18),transparent 50%)}' +
    '.hero-content{position:relative;z-index:1}.sx-lights{top:118px}#vf-code-band[style*="none"] ~ #sx-scene .hero{padding-top:14rem}#vf-code-band[style*="none"] ~ #sx-scene .hero .scroll-hint{display:none}#vf-code-band:not([style*="none"]) ~ #sx-scene .hero .sx-lights{top:0}.scroll-hint{z-index:1}' +
    '.sx-gifts{max-width:1100px;margin:0 auto;padding:3.5rem 1.5rem 1rem;text-align:center;scroll-margin-top:90px}' +
    '.sx-gifts .k{font-size:.62rem;letter-spacing:.3em;text-transform:uppercase;color:var(--amber-warm)}.sx-gifts h2{font-family:"Cormorant Garamond",serif;font-weight:300;font-size:clamp(2rem,4vw,2.8rem);color:var(--silver);margin:.6rem 0 2rem}' +
    '.sx-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.25rem}' +
    '.sx-card{display:flex;flex-direction:column;gap:.8rem;padding:2rem 1.4rem;text-decoration:none;border:1px solid rgba(212,168,120,.28);border-top:2px solid var(--amber-warm);background:linear-gradient(180deg,rgba(212,140,70,.10),rgba(255,255,255,.01))}' +
    '.sx-card:hover{border-color:var(--amber-warm)}.sx-card i{font-style:normal;font-size:.6rem;letter-spacing:.28em;text-transform:uppercase;color:var(--amber-warm)}.sx-card b{font-family:"Cormorant Garamond",serif;font-weight:400;font-size:1.55rem;line-height:1.2;color:var(--silver)}.sx-card span{font-size:.8rem;line-height:1.7;color:var(--silver-mid)}.sx-card em{font-style:normal;margin-top:auto;font-size:.62rem;letter-spacing:.2em;text-transform:uppercase;color:var(--silver)}' +
    '#vf-code-band{border-top:2px solid var(--amber-warm)!important;box-shadow:0 0 40px rgba(212,140,70,.14)}' +
    '@media(max-width:768px){.sx-grid{grid-template-columns:1fr}.sx-lights{top:90px}}');
  drift(70, function (w, h) { var big = Math.random() < .22; return { x: Math.random() * w, y: Math.random() * h, r: big ? Math.random() * 22 + 10 : Math.random() * 1.8 + .6, a: big ? Math.random() * .09 + .05 : Math.random() * .5 + .35, v: Math.random() * .25 + .08, s: Math.random() * 6 }; },
    function (f, w, h) { f.y -= f.v; f.s += .012; f.x += Math.sin(f.s) * .2; if (f.y < -f.r) { f.y = h + f.r; f.x = Math.random() * w; } },
    function (x, f) { x.fillStyle = 'rgba(232,184,120,' + f.a * (.75 + .25 * Math.sin(f.s * 3)) + ')'; x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.29); x.fill(); });
  hero.appendChild(lights(['#e8b878', '#f3d9ad', '#c9764a']));
  var q = function (s) { return hero.querySelector(s); };
  if (q('.hero-eyebrow')) q('.hero-eyebrow').textContent = 'Scent of the Season';
  if (q('h1 .setup')) q('h1 .setup').textContent = 'Gift A';
  if (q('.hero-sub')) q('.hero-sub').innerHTML = 'Their aura arrives before they do.<br>Wrap it well.';
  if (q('.hero-actions')) q('.hero-actions').innerHTML = '<a href="quiz/index.html" class="btn-primary">Find a Gift &rarr;</a><a href="#sx-gifts" class="btn-ghost">Gifts by Wearer</a>';
  function card(k, href, t, d) { return '<a class="sx-card" href="' + href + '"><i>' + k + '</i><b>' + t + '</b><span>' + d + '</span><em>Read it &rarr;</em></a>'; }
  scene.insertAdjacentHTML('afterend', '<section class="sx-gifts" id="sx-gifts"><span class="k">The Holiday Edit</span><h2>Gifts by Wearer</h2><div class="sx-grid">' +
    card('For Him', 'blog/stronger-with-you-intensely/', 'Stronger With You Intensely', 'Giorgio Armani. Pink pepper, toffee, cinnamon, vanilla and suede.') +
    card('For Her', 'blog/la-favorite/', 'La Favorite', 'Jean Paul Gaultier. Jasmine sambac, rose, benzoin, tonka and vanilla.') +
    card('For Anyone', 'blog/khamrah-vs-mira-vs-qahwa/', 'The Khamrah Three', 'Lattafa&rsquo;s original spice, Qahwa&rsquo;s coffee and Mira&rsquo;s red currant, side by side.') + '</div></section>');
})();
