const SK = {
  core: ['C#', 'Unity Editor Scripting', 'C++', 'HLSL'],
  'unity systems': ['Addressables', 'Assembly Definitions', 'ScriptableObjects', 'Object Pooling', 'EditorWindow'],
  'mobile & platforms': ['Mobile-first', 'Android', 'iOS', 'WebGL', 'Free-to-play'],
  'tools & pipeline': ['Git & GitHub', 'Visual Studio', 'DirectX 11', 'SFML', 'Godot']
};
const PR = {
  'curation-curiosity': {
    n: 'Curation Curiosity',
    s: 'Featured — vertical slice',
    i: 'curation-curiosity.png',
    g: ['curation-curiosity2.png', 'curation-curiosity3.png'],
    d: 'A 3D educational puzzle game where players restore animal totems by identifying biological traits. Touchscreen-first: swipe to rotate, tap to select, drag to answer.',
    r: 'Programming Lead / Systems Engineer. The design lead authored all levels with my tools, without touching code.',
    t: ['Unity', 'C#', 'Addressables', 'Custom Level Editor', 'Assembly Definitions', 'Android', 'WebGL'],
    c: ['Assembly Definition Architecture', 'Custom Level Editor (EditorWindow)', 'Addressables Asset Pipeline', 'Event-Driven Touch Input', 'Particle Object Pooler'],
    l: [['play on itch.io', 'https://loldope19.itch.io/curation-curiosity'], ['video demo', 'https://youtu.be/7LQwD79f_xo'], ['github', 'https://github.com/loldope19/Curation-Curiosity']]
  },
  'through-the-thicket': {
    n: 'Through the Thicket',
    s: 'Archived — collaborative',
    i: 'beyond-the-thicket.png',
    g: ['beyond-the-thicket2.png', 'beyond-the-thicket3.png'],
    d: 'Collaborative RPG prototype. Full combat architecture and overworld persistence: defeated enemies stay gone, the player returns to their exact position after battle, all data-driven via ScriptableObjects.',
    r: 'Contracted Programmer: combat architecture, persistence layer, and handover docs.',
    t: ['Unity', 'C#', 'Combat Systems', 'ScriptableObjects'],
    c: ['GameManager (persistent singleton)', 'CombatManager state machine', 'Enemy persistence system', 'EncounterData workflow', 'Technical handover guide'],
    l: [['itch.io', 'https://thicket-studios.itch.io/through-the-thicket']]
  },
  'directx-engine': {
    n: 'DirectX 11 Rendering Engine',
    s: 'Archived — coursework',
    i: 'directx-engine.png',
    d: 'A rendering engine built from scratch in C++ and DirectX 11 for GDENG03 (Game Engines 03). No engine abstraction. First triangle to ECS, IMGUI editor UI, scene management, texturing and a freefly camera.',
    r: 'Solo developer (personal build); fog and shader architecture on a group variant.',
    t: ['C++', 'DirectX 11', 'HLSL', 'IMGUI', 'ECS'],
    c: ['Full rendering pipeline', 'Engine time & animation', 'Camera & input', 'IMGUI editor UI', 'Entity Component System'],
    l: [['github (personal)', 'https://github.com/loldope19/GDENG03_DirectX3D_Triangle'], ['github (group)', 'https://github.com/FurehXD/GDENG03-Engine'], ['video demo', 'https://youtu.be/NUpJJSo8ReY']]
  },
  'sfml-kong': {
    n: 'SFML Kong',
    s: 'Archived — coursework',
    i: 'sfml-kong2.png',
    g: ['sfml-kong.png'],
    d: 'Donkey Kong-inspired platformer in C++ and SFML. Buggy, but kept on purpose as a record of early-stage learning.',
    r: 'Collaborative coursework.',
    t: ['C++', 'SFML'],
    c: [],
    l: [['github', 'https://github.com/shrimp-n00dle/gdadprg_mco'], ['video demo', 'https://youtu.be/dTYrfAS9PWA']]
  }
};
const CT = [['email', 'sydrenzcao09@gmail.com', 'mailto:sydrenzcao09@gmail.com'], ['github', 'loldope19', 'https://github.com/loldope19'], ['linkedin', 'sydrenz-anthony-cao', 'https://www.linkedin.com/in/sydrenz-anthony-cao-989707372'], ['itch.io', 'loldope19', 'https://loldope19.itch.io']];
const $ = s => document.querySelector(s), R = (l, v, c = '') => `<div class="row"><label>${l}</label><div class="f ${c}">${v}</div></div>`, C = (t, b) => `<div class="comp"><h4 onclick="this.parentNode.classList.toggle('c')">${t}</h4><div class="rows">${b}</div></div>`, H = (n, ic) => `<div class="hd"><div class="box">${ic}</div><div class="nm">${n}</div></div>`, A = (l, a) => R(l, 'Size ' + a.length) + a.map((x, i) => R('Element ' + i, x)).join(''), LK = l => l.map(([a, h]) => R('Link', '<a href="' + h + '" target="_blank" rel="noopener">↗ ' + a + '</a>')).join('');
const V = {
  about: () => H('About', '◈') + C('Profile (Script)', R('Status', 'Final year · DLSU Laguna, grad. mid-2026') + R('Specialisation', 'Tools &amp; Systems — Unity · C# · Mobile-first') + R('Target Market', 'UK · Mobile') + R('Education', 'BS Interactive Entertainment, Major in Game Development — De La Salle University')) + C('Bio (Text Area)', R('Text', 'Specialising in the systems and tooling layer between the engine and the designer. Focus: Unity editor tooling, gameplay systems architecture and runtime performance for mobile. I like work that makes other people\'s jobs easier. A level editor a designer can pick up without a tutorial, an asset pipeline that loads what it needs and nothing more. Looking for a junior tools/systems role in the UK.', 'ta')),
  skills: () => H('Skills', '▤') + C('Skill Groups (Script)', A('Groups', Object.keys(SK))),
  projects: () => H('Projects', '▦') + C('Project List (Script)', A('Projects', Object.values(PR).map(p => p.n))),
  contact: () => H('Contact', '✉') + C('Contact (Script)', R('Open to', 'Junior systems &amp; tools roles, internships, collaborations. Mobile-first UK studios especially.') + CT.map(([a, v, h]) => R(a, '<a href="' + h + '" target="_blank">' + v + '</a>')).join(''))
};
Object.keys(SK).forEach(k => V['sk:' + k] = () => H(k, '▤') + C('Skill Group (Script)', A('Skills', SK[k]), 'mono'));
Object.entries(PR).forEach(([k, p]) => V[k] = () => H(p.n, '▦') + C('Project (Script)', R('Status', p.s) + R('Description', p.d, 'ta') + R('Role', p.r, 'ta')) + C('Tech Stack', A('Tech', p.t)) + (p.c.length ? C('Contributions', A('Key work', p.c)) : '') + C('Links', LK(p.l)));
const T = [['Portfolio', '', '◆', 0], ['About', 'about', '◈', 1], ['Skills', 'skills', '▤', 1], ...Object.keys(SK).map(k => [k, 'sk:' + k, '·', 2]), ['Projects', 'projects', '▦', 1], ...Object.entries(PR).map(([k, p]) => [p.n, k, '▫', 2]), ['Contact', 'contact', '✉', 1]];
$('#tree').innerHTML = T.map(([n, id, ic, d]) => `<div data-id="${id}" style="padding-left:${6 + d * 14}px"><i>${d < 2 && id !== 'about' && id !== 'contact' ? '▾' : ''}</i><span class="ic">${ic}</span>${n}</div>`).join('');
$('#pj').innerHTML = Object.entries(PR).map(([k, p]) => `<div data-id="${k}"><img src="assets/images/${p.i}" alt=""><span>${p.n}</span></div>`).join('');
const log = (c, m, l) => $('#cs').insertAdjacentHTML('beforeend', `<div><em>${l}</em><span class="${c}">${m}</span></div>`);
log('o', 'Portfolio loaded. 0 errors, 0 warnings.', '[00:00]');
CT.forEach(([a, v, h], i) => log('', '<b>' + a + '</b> → <a href="' + h + '" target="_blank">' + v + '</a>', '[00:0' + (i + 1) + ']'));
log('o', 'Open to junior tools &amp; systems roles, internships and collaborations.', '[00:05]');
function sel(id) {
  $('#inspector').innerHTML = V[id]();
  document.querySelectorAll('[data-id]').forEach(e => e.classList.toggle('sel', e.dataset.id === id));
  if (PR[id]) {
    game(id);
    view('gm');
  }
  else
    view('sc');
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-id]');
  if (t && t.dataset.id)
    sel(t.dataset.id);
  const b = e.target.closest('[data-p]');
  if (b)
    tab(b.dataset.p);
  const v = e.target.closest('[data-v]');
  if (v) {
    view(v.dataset.v);
    if (v.dataset.v === 'gm' && !gp)
      game('curation-curiosity');
  }
  const ar = e.target.closest('[data-g]');
  if (ar)
    go(+ar.dataset.g);
  const gs = e.target.closest('[data-i]');
  if (gs)
    pick(+gs.dataset.i, gs);
});
$('#play').onclick = function () {
  document.body.classList.toggle('play');
  this.classList.toggle('on');
};
function tab(id) {
  document.querySelectorAll('[data-p]').forEach(x => x.classList.toggle('on', x.dataset.p === id));
  document.querySelectorAll('.pane').forEach(x => x.classList.toggle('on', x.id === id));
}
const MI = {};
let mc = 0;
const it = (l, a) => {
  MI['m' + mc] = a;
  return `<div data-a="m${mc++}">${l}</div>`;
};
const M = {
  File: CT.map(([a, v, h]) => it(a + ' ↗', h)),
  Edit: [it('Play', () => $('#play').click()), it('Clear Console', () => $('#cs').innerHTML = '')],
  Assets: Object.entries(PR).map(([k, p]) => it(p.n, () => sel(k))),
  GameObject: [['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'], ['Contact', 'contact']].map(([n, i]) => it(n, () => sel(i))),
  Component: Object.keys(SK).map(k => it(k, () => sel('sk:' + k))),
  Window: [it('Project', () => tab('pj')), it('Console', () => tab('cs'))],
  Help: [it('About this page', () => {
    log('o', 'Built with HTML, CSS and a bit of JavaScript.', '[--:--]');
    tab('cs');
  })]
};
let om = null;
const closeM = () => {
  document.querySelectorAll('.dd').forEach(d => d.remove());
  document.querySelectorAll('.menubar .open').forEach(s => s.classList.remove('open'));
  om = null;
};
function openM(s) {
  closeM();
  om = s;
  s.classList.add('open');
  document.body.insertAdjacentHTML('beforeend', `<div class="dd" style="left:${Math.min(s.getBoundingClientRect().left, innerWidth - 200)}px">${M[s.dataset.m].join('')}</div>`);
}
document.querySelectorAll('[data-m]').forEach(s => {
  s.onclick = e => {
    e.stopPropagation();
    om === s ? closeM() : openM(s);
  };
  s.onmouseenter = () => {
    if (om && om !== s)
      openM(s);
  };
});
document.addEventListener('click', e => {
  const d = e.target.closest('[data-a]');
  if (d) {
    const a = MI[d.dataset.a];
    closeM();
    typeof a === 'function' ? a() : a.startsWith('mailto') ? location.href = a : window.open(a, '_blank');
  }
  else
    closeM();
});
let gi = 0, gp = null, gt = null;
const view = id => {
  document.querySelectorAll('[data-v]').forEach(x => x.classList.toggle('on', x.dataset.v === id));
  document.querySelectorAll('.vp').forEach(x => x.classList.toggle('on', x.id === id));
};
const thumb = y => `<img src="https://img.youtube.com/vi/${y}/hqdefault.jpg" alt=""><b class="pl">▶</b>`;
const slides = p => {
  const s = [p.i, ...(p.g || [])].map(x => ({ i: 'assets/images/' + x })), y = p.l.find(x => /youtu/.test(x[1]));
  if (y)
    s.push({ y: y[1].split('/').pop().split('?')[0] });
  return s;
};
function pos() {
  const el = [...document.querySelectorAll('.sl')], n = el.length;
  el.forEach((e, i) => {
    let o = ((i - gi) % n + n) % n;
    if (o > n / 2)
      o -= n;
    const a = Math.abs(o);
    e.style.transform = `translate(-50%,-50%) translateX(${o * 60}%) rotateY(${-o * 38}deg) scale(${a ? .78 : 1})`;
    e.style.opacity = a > 1 ? 0 : a ? .5 : 1;
    e.style.zIndex = 9 - a;
    e.style.pointerEvents = a > 1 ? 'none' : 'auto';
  });
  document.querySelectorAll('.dots u').forEach((u, i) => u.classList.toggle('on', i === gi));
}
const rs = () => document.querySelectorAll('.sl[data-y]').forEach(e => {
  if (e.querySelector('iframe'))
    e.innerHTML = thumb(e.dataset.y);
});
function go(d) {
  const n = document.querySelectorAll('.sl').length;
  gi = (gi + d + n) % n;
  rs();
  pos();
}
function pick(i, el) {
  if (i === gi && el.dataset.y && el.classList.contains('sl'))
    el.innerHTML = `<iframe src="https://www.youtube.com/embed/${el.dataset.y}?autoplay=1" allow="autoplay;encrypted-media;fullscreen" allowfullscreen></iframe>`;
  else {
    gi = i;
    rs();
    pos();
  }
}
function game(k) {
  gp = k;
  gi = 0;
  const p = PR[k], S = slides(p);
  $('#gm').innerHTML = `<div class="gal" id="gal">${S.map((s, i) => s.y ? `<div class="sl" data-i="${i}" data-y="${s.y}">${thumb(s.y)}</div>` : `<div class="sl" data-i="${i}"><img src="${s.i}" alt=""></div>`).join('')}<button class="ar l" data-g="-1">‹</button><button class="ar r" data-g="1">›</button><div class="dots">${S.map((_, i) => `<u data-i="${i}"></u>`).join('')}</div></div><div class="gd"><div class="eb">${p.s}</div><h2>${p.n}</h2><div class="tg">${p.t.map(x => `<span>${x}</span>`).join('')}</div><p>${p.d}</p><h5>Role</h5><p>${p.r}</p>${p.c.length ? `<h5>Key work</h5><ul>${p.c.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}<div class="btns">${p.l.map(([a, u]) => `<a href="${u}" target="_blank" rel="noopener"><button>↗ ${a}</button></a>`).join('')}</div></div>`;
  pos();
  clearInterval(gt);
  gt = setInterval(() => {
    if (S.length > 1 && !$('#gal:hover') && !$('.sl iframe'))
      go(1);
  }, 4500);
}
sel('about');
