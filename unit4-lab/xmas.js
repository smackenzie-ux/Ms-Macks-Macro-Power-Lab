/* =====================================================================
   Christmas decorations for the Unit 4 Power Lab (Ms. Mack)
   Shows Dec 1 to Jan 6 each year, then switches itself off.
   Add ?xmas=1 to the page address to see it any day, ?xmas=0 to hide it.
   To remove for good: delete the <script src="xmas.js"> line in index.html.
   ===================================================================== */
(function(){
  'use strict';
  const q = location.search, now = new Date(), m = now.getMonth(), d = now.getDate();
  const inSeason = m === 11 || (m === 0 && d <= 6);
  if (/[?&]xmas=0/.test(q) || (!inSeason && !/[?&]xmas=1/.test(q))) return;
  const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg';

  /* ---------- styles ---------- */
  const css = `
.xm-hat{position:absolute; pointer-events:none; overflow:visible}
.xm-uni{position:relative; display:inline-block}
.xm-uni .xm-hat{width:.78em; height:.62em; left:.14em; top:-.36em; transform:rotate(-14deg)}
.unis span.xm-uni{position:absolute}
.parade .u.xm-uni .xm-hat{left:.16em; top:-.34em}
.xm-lights{position:relative; height:34px; margin:0 -8px 2px; pointer-events:none}
.xm-lights svg{display:block; width:100%; height:34px; overflow:visible}
.xm-bulb{transform-box:fill-box; transform-origin:50% 0}
.xm-glow{animation:xmTwinkle 1.6s ease-in-out infinite alternate}
@keyframes xmTwinkle{0%{opacity:1} 100%{opacity:.35}}
.xm-snow{position:fixed; inset:0; z-index:-1; pointer-events:none; overflow:hidden}
.xm-snow i{position:absolute; top:-30px; font-style:normal; color:#8fbbe3; opacity:.7; animation:xmFall linear infinite}
@keyframes xmFall{to{transform:translate(var(--sx,20px),110vh) rotate(260deg)}}
.xm-greet{display:inline-flex; align-items:center; gap:6px; margin-top:6px; padding:3px 10px 3px 8px; border-radius:999px;
  font-family:var(--body); font-size:13px; font-weight:700; color:#fff; background:#c8283a;
  box-shadow:0 2px 0 #8f1626; background-image:repeating-linear-gradient(-45deg, rgba(255,255,255,.14) 0 6px, transparent 6px 12px)}
.xm-greet b{color:#ffe7a8}
.xm-holly{position:absolute; width:30px; height:24px; top:-10px; right:10px; pointer-events:none; z-index:1}
.card[data-sec]{position:relative}
.xm-pun{display:flex; gap:12px; align-items:center; flex-wrap:wrap; margin:14px 0 0; max-width:720px; padding:10px 14px; border-radius:12px;
  background:color-mix(in srgb, #2a9d6f 10%, var(--surface)); border:1.5px dashed #2a9d6f; font-size:15px}
.xm-pun .xm-pk{font-family:var(--mono); font-size:11.5px; text-transform:uppercase; letter-spacing:.06em; color:#1f7a4d; font-weight:700}
.xm-pun .xm-pt{flex:1 1 300px}
.xm-pun button{font:inherit; font-size:13.5px; font-weight:700; cursor:pointer; border-radius:999px; padding:5px 12px; border:1.5px solid #c8283a; background:var(--surface); color:#c8283a}
.xm-pun button:hover{background:#c8283a; color:#fff}
@media (max-width:520px){ .xm-lights{height:26px} .xm-lights svg{height:26px} .xm-greet{font-size:12px} }
@media (prefers-reduced-motion: reduce){ .xm-glow{animation:none} .xm-snow{display:none} }
@media print{ .xm-lights,.xm-snow,.xm-hat,.xm-greet,.xm-holly,.xm-pun{display:none !important} }
`;
  const st = document.createElement('style'); st.id = 'xmas-css'; st.textContent = css; document.head.append(st);

  /* ---------- Santa hat (drawn in a 100 x 80 box, brim along the bottom) ---------- */
  const HAT = `
<path d="M14 62 C18 34 38 12 64 10 C84 9 96 22 94 46 C90 36 84 30 77 30 C70 31 72 46 82 62 Z" fill="#d62839"/>
<path d="M64 10 C84 9 96 22 94 46 C90 36 84 30 77 30 C74 30 72 33 72 37 C66 24 62 16 64 10 Z" fill="#a91b2b" opacity=".55"/>
<circle cx="93" cy="50" r="9.5" fill="#fff" stroke="#d9e2ec" stroke-width="1.5"/>
<rect x="6" y="56" width="84" height="20" rx="10" fill="#fff" stroke="#d9e2ec" stroke-width="1.5"/>
<path d="M14 63 q4 -3 8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0" fill="none" stroke="#e6edf4" stroke-width="2"/>`;
  function hatSvg(){
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', '0 0 100 80'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('class', 'xm-hat');
    s.innerHTML = HAT; return s;
  }

  /* Hat on Ms. Mack's avatar: drawn inside the avatar so the copies in "Ms. Mack's tip" boxes wear it too */
  const av = document.querySelector('header svg.avatar');
  if (av && !av.querySelector('.xm-avhat')) {
    av.style.overflow = 'visible';
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'xm-avhat');
    g.setAttribute('transform', 'translate(10 -48) rotate(-12 100 60) scale(1.55)');
    g.innerHTML = HAT; av.append(g);
  }

  /* Hats on unicorns: the one in the title, the floating ones, and the parade after a win */
  function hatUni(el){
    if (!el || el.classList.contains('xm-uni') || !/🦄/.test(el.textContent)) return;
    el.classList.add('xm-uni'); el.append(hatSvg());
  }
  document.querySelectorAll('.hdr-uni, .unis span').forEach(hatUni);
  const unis = document.querySelector('.unis');
  if (unis) { /* swap the floating rainbows and sparkles for Christmas things */
    const swap = ['❄️', '🎄', '⛄', '🎁']; let k = 0;
    unis.querySelectorAll('span.spark').forEach(s => { s.textContent = swap[k++ % swap.length]; });
  }
  new MutationObserver(list => list.forEach(r => r.addedNodes.forEach(n => {
    if (n.nodeType === 1 && n.classList.contains('parade')) hatUni(n.querySelector('.u'));
  }))).observe(document.body, {childList: true});

  /* String of twinkling lights across the top of the page */
  const top = document.querySelector('header.top');
  const lights = document.createElement('div'); lights.className = 'xm-lights'; lights.setAttribute('aria-hidden', 'true');
  if (top) top.before(lights);
  const COLS = ['#e63946', '#f4b400', '#2a9d6f', '#3f7fd6', '#c45cf0'];
  function drawLights(){
    const w = Math.max(320, lights.clientWidth || 900), gap = w < 560 ? 38 : 46, n = Math.ceil(w / gap) + 1;
    let wire = 'M0 4', bulbs = '';
    for (let i = 0; i < n; i++) {
      const x = i * gap, mx = x + gap / 2;
      wire += ` Q${mx} 18 ${x + gap} 4`;
      const c = COLS[i % COLS.length], by = 11, delay = (i % 4) * 0.4 + (i % 3) * 0.17;
      bulbs += `<g class="xm-bulb" transform="translate(${mx} ${by}) rotate(${i % 2 ? 8 : -8})">
        <rect x="-3.5" y="0" width="7" height="5" rx="1.2" fill="#3d4a5c"/>
        <ellipse class="xm-glow" cx="0" cy="12" rx="9" ry="10" fill="${c}" opacity=".28" style="animation-delay:${delay}s"/>
        <ellipse cx="0" cy="12" rx="5" ry="7.5" fill="${c}"/>
        <ellipse cx="-1.6" cy="9.5" rx="1.4" ry="2.4" fill="#fff" opacity=".6"/></g>`;
    }
    lights.innerHTML = `<svg viewBox="0 0 ${w} 34" preserveAspectRatio="xMinYMin slice"><path d="${wire}" fill="none" stroke="#2f5d43" stroke-width="2"/>${bulbs}</svg>`;
  }
  drawLights();
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(drawLights, 150); });

  /* Greeting under the title */
  const by = document.querySelector('header .brand .by');
  if (by) {
    const gr = document.createElement('div'); gr.className = 'xm-greet';
    gr.innerHTML = '<span>🎄</span><span>Merry Christmas from <b>Ms. Mack</b>!</span><span>🎁</span>';
    by.after(gr);
  }

  /* Holly on the station cards (home page is redrawn when students return, so watch for new cards) */
  const HOLLY = `<svg class="xm-holly" viewBox="0 0 60 48" aria-hidden="true">
<path d="M30 30 C22 18 10 20 3 12 C10 26 4 30 8 38 C14 32 22 36 30 30 Z" fill="#1f7a4d"/>
<path d="M30 30 C38 18 50 20 57 12 C50 26 56 30 52 38 C46 32 38 36 30 30 Z" fill="#2a9d6f"/>
<circle cx="25" cy="32" r="5.5" fill="#d62839"/><circle cx="35" cy="32" r="5.5" fill="#d62839"/><circle cx="30" cy="25" r="5.5" fill="#e63946"/>
<circle cx="28.5" cy="23.5" r="1.4" fill="#fff" opacity=".7"/></svg>`;
  function holly(){
    document.querySelectorAll('.card[data-sec]').forEach(c => {
      if (!c.querySelector('.xm-holly')) c.insertAdjacentHTML('beforeend', HOLLY);
    });
  }
  const app = document.getElementById('app');

  /* Holiday econ puns on the home page (a new one each visit, or tap "Another one") */
  const PUNS = [
    "What do you call a reindeer who cuts the discount rate? Rudolph the Red-Nosed <b>Easer</b>.",
    "Rudolph keeps his savings in his favorite account: a <b>dear-mand deposit</b>.",
    "Santa checks his list twice because it's really a <b>T-account</b>: nice kids on one side, coal on the other.",
    "Frosty keeps all his wealth in <b>liquid assets</b>. Very liquid by March.",
    "A gingerbread house is a great <b>store of value</b>… until someone takes a bite.",
    "Coal in your stocking is technically <b>commodity money</b>. Terrible <b>medium of exchange</b>, though.",
    "Jingle bells, bond prices fell, so <b>interest rates went up</b>! 🎶",
    "When the government borrows all the reindeer, private sleighs get <b>crowded out</b>.",
    "Santa's favorite Fed tool? <b>Open market purchases</b>. More money in the system means more toys in the stockings.",
    "Why did the elf love the money multiplier? Every new reserve made <b>1/rr</b> times the presents.",
    "The North Pole bank says reserves are <b>ample</b>. So is the cookie supply.",
    "My holiday wish list: world peace, a new phone, and <b>2% inflation</b>.",
    "The elves asked for a raise. Santa said, \"Sure, but is that a <b>real</b> raise or just a <b>nominal</b> one?\"",
    "Why did the snowman buy bonds when interest rates were high? He knew that when rates <b>melt</b>, bond prices <b>rise</b>.",
    "Santa's sleigh has a <b>fractional reserve</b> of carrots: he only keeps a few on board and lends the rest to the reindeer.",
    "Ho ho hold on! When the Fed sells bonds, the money supply <b>shrinks</b> faster than the cookies on Christmas Eve."
  ];
  let punI = Math.floor(Math.random() * PUNS.length);
  function punBox(){
    if (!app || app.querySelector('.xm-pun')) return;
    const hello = app.querySelector(':scope > p.hello');
    if (!hello) return; /* home page only */
    const box = document.createElement('div'); box.className = 'xm-pun';
    box.innerHTML = '<span class="xm-pk">🎅 Holiday pun</span><span class="xm-pt" aria-live="polite"></span><button type="button">Another one 🎁</button>';
    const txt = box.querySelector('.xm-pt');
    const show = () => { txt.innerHTML = PUNS[punI % PUNS.length]; };
    box.querySelector('button').onclick = () => { punI++; show(); };
    show(); hello.after(box);
  }
  if (app) { holly(); punBox(); new MutationObserver(() => { holly(); punBox(); }).observe(app, {childList: true, subtree: true}); }

  /* Gentle snow behind everything (off for students who turn off motion) */
  if (!still) {
    const snow = document.createElement('div'); snow.className = 'xm-snow'; snow.setAttribute('aria-hidden', 'true');
    const flakes = innerWidth < 560 ? 16 : 28;
    for (let i = 0; i < flakes; i++) {
      const f = document.createElement('i');
      f.textContent = i % 3 ? '❄' : '•';
      const size = 10 + Math.random() * 16, dur = 9 + Math.random() * 10;
      f.style.cssText = `left:${Math.random() * 100}%;font-size:${size}px;animation-duration:${dur}s;animation-delay:${-Math.random() * dur}s;--sx:${Math.round(Math.random() * 80 - 40)}px`;
      snow.append(f);
    }
    document.body.prepend(snow);
  }
})();
