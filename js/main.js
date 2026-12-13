/* main.js: render data dari data.js + semua interaksi */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
const E = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const MAIL = CV.email.join('@');
const root = document.documentElement;
const SEC = [['home', 'Home'], ['about', 'About'], ['education', 'Education'], ['skills', 'Skills'], ['experience', 'Experience'], ['projects', 'Projects'], ['certificates', 'Certificates'], ['contact', 'Contact']];

/* animasi muncul saat scroll */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .15 });
function observe() { $$('.rv:not(.in)').forEach(el => RM ? el.classList.add('in') : io.observe(el)); }

/* tema gelap/terang (disimpan di localStorage) */
try { root.dataset.theme = localStorage.getItem('theme') || 'dark'; } catch (e) { root.dataset.theme = 'dark'; }
$('#theme').onclick = () => {
  const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = t;
  try { localStorage.setItem('theme', t); } catch (e) {}
};

/* navbar */
$('#links').innerHTML = SEC.map(s => `<a href="#${s[0]}">${s[1]}</a>`).join('');
$('#menu').onclick = e => {
  const o = $('#links').classList.toggle('open');
  e.currentTarget.setAttribute('aria-expanded', o);
};
$('#links').onclick = () => $('#links').classList.remove('open');

/* hero */
$('#name').textContent = CV.name;
$('#photo').src = CV.photo;
const cv = $('#cv');
if (CV.cv) { cv.href = CV.cv; cv.setAttribute('download', ''); }
else { cv.removeAttribute('href'); cv.setAttribute('aria-disabled', 'true'); cv.title = 'TODO: ISI DI SINI'; }
const tg = $('#tag'); let ti = 0;
if (RM) tg.textContent = CV.tagline;
else (function t() { tg.textContent = CV.tagline.slice(0, ++ti); if (ti < CV.tagline.length) setTimeout(t, 45); })();

/* about */
const tags = a => a.map(x => `<span class="tag">${E(x)}</span>`).join('');
$('#about-c').innerHTML = `<p class="lead">${E(CV.about)}</p><div class="grid">
<article class="card rv"><h3>Minat</h3><p>${tags(CV.interests)}</p></article>
<article class="card rv"><h3>Karakter</h3><p>${tags(CV.traits)}</p></article>
<article class="card rv"><h3>Tujuan Karier</h3><p>${E(CV.goal)}</p></article></div>`;

/* education */
$('#education-c').innerHTML = `<ol class="tl">${CV.education.map(e => `<li class="rv"><span class="yr">${E(e.year)}</span><h3>${E(e.school)}</h3><p>${E(e.major)}</p></li>`).join('')}</ol>`;

/* skills: tab Technical / Soft Skills */
const sk = $('#skills-c');
sk.innerHTML = `<div class="tabs" role="tablist"><button role="tab" aria-selected="true" data-k="tech">Technical</button><button role="tab" aria-selected="false" data-k="soft">Soft Skills</button></div><div class="grid" id="skgrid"></div>`;
function drawSk(k) {
  $('#skgrid').innerHTML = CV.skills[k].map(s => `<div class="card sk rv"><span class="ic" aria-hidden="true">${s.i}</span><h3>${E(s.n)}</h3>${s.v ? `<div class="bar" role="progressbar" aria-label="${E(s.n)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${s.v}"><i style="--v:${s.v}%"></i></div>` : ''}</div>`).join('');
  observe();
}
$$('.tabs button', sk).forEach(b => b.onclick = () => {
  $$('.tabs button', sk).forEach(x => x.setAttribute('aria-selected', x === b));
  drawSk(b.dataset.k);
});
drawSk('tech');

/* experience: kartu bisa dibuka */
$('#experience-c').innerHTML = CV.experience.map(x => `<details class="card rv"><summary><b>${E(x.role)}</b><span>${E(x.org)} | ${E(x.period)}</span></summary><ul>${x.tasks.map(t => `<li>${E(t)}</li>`).join('')}</ul></details>`).join('');

/* projects: filter + modal */
const dlg = $('#dlg');
const cats = ['Semua', ...new Set(CV.projects.map(p => p.cat))];
$('#projects-c').innerHTML = `<div class="tabs" role="group" aria-label="Filter proyek">${cats.map((c, i) => `<button aria-pressed="${!i}" data-c="${c}">${c}</button>`).join('')}</div><div class="grid" id="pgrid"></div>`;
function drawP(c) {
  $('#pgrid').innerHTML = CV.projects.map((p, i) => [p, i]).filter(([p]) => c === 'Semua' || p.cat === c)
    .map(([p, i]) => `<button class="card rv" data-i="${i}"><span class="tag">${E(p.cat)}</span><h3>${E(p.title)}</h3><p>${E(p.short)}</p></button>`).join('');
  observe();
}
$$('#projects-c .tabs button').forEach(b => b.onclick = () => {
  $$('#projects-c .tabs button').forEach(x => x.setAttribute('aria-pressed', x === b));
  drawP(b.dataset.c);
});
drawP('Semua');
$('#pgrid').onclick = e => {
  const c = e.target.closest('[data-i]'); if (!c) return;
  const p = CV.projects[c.dataset.i];
  dlg.innerHTML = `<button class="x" aria-label="Tutup">✕</button><h3>${E(p.title)}</h3><p>${E(p.desc)}</p><p>${tags(p.tech)}</p><p>${p.link ? `<a class="btn" href="${E(p.link)}" target="_blank" rel="noopener">Lihat proyek</a>` : '<small>Link GitHub/demo: TODO: ISI DI SINI</small>'}</p>`;
  dlg.showModal();
};
dlg.onclick = e => { if (e.target === dlg || e.target.closest('.x')) dlg.close(); };

/* certificates: lightbox + panah */
const lb = $('#lb'); let ci = 0;
$('#certificates-c').innerHTML = `<div class="grid">${CV.certs.map((c, i) => `<button class="card rv" data-i="${i}"><span class="ic" aria-hidden="true">🏅</span><h3>${E(c.title)}</h3><p>${E(c.issuer)}</p><small>${E(c.date)}</small></button>`).join('')}</div>`;
function showC(n) {
  ci = (n + CV.certs.length) % CV.certs.length;
  const c = CV.certs[ci];
  $('#lbc').innerHTML = `<span class="ic" aria-hidden="true">🏅</span><h3>${E(c.title)}</h3><p>${E(c.issuer)} | ${E(c.date)}</p><p>${E(c.desc)}</p><small>${ci + 1} / ${CV.certs.length}</small>`;
}
$('#certificates-c').onclick = e => { const c = e.target.closest('[data-i]'); if (c) { showC(+c.dataset.i); lb.showModal(); } };
$('#pv').onclick = () => showC(ci - 1);
$('#nx').onclick = () => showC(ci + 1);
$('#lbx').onclick = () => lb.close();
lb.onclick = e => { if (e.target === lb) lb.close(); };
lb.onkeydown = e => { if (e.key === 'ArrowLeft') showC(ci - 1); if (e.key === 'ArrowRight') showC(ci + 1); };

/* contact: kartu + form mailto */
$('#contact-c').innerHTML = `<div class="grid">
<a class="card rv" href="mailto:${MAIL}"><span class="ic" aria-hidden="true">✉️</span><h3>Email</h3><p>${MAIL}</p></a>
<a class="card rv" href="${CV.github}" target="_blank" rel="noopener"><span class="ic" aria-hidden="true">💻</span><h3>GitHub</h3><p>${CV.github.replace('https://', '')}</p></a></div>
<form id="f" class="card"><label>Nama<input name="n" required autocomplete="name"></label><label>Pesan<textarea name="m" rows="4" required></textarea></label><button class="btn">Kirim lewat email</button></form>`;
$('#f').onsubmit = e => {
  e.preventDefault();
  const f = e.target;
  location.href = `mailto:${MAIL}?subject=${encodeURIComponent('Pesan dari ' + f.n.value)}&body=${encodeURIComponent(f.m.value)}`;
};

/* terminal mini */
const out = $('#tout'), tin = $('#tin');
const CMD = {
  help: () => 'Perintah: help, about, skills, projects, contact, clear',
  about: () => CV.about,
  skills: () => CV.skills.tech.map(s => '- ' + s.n).join('\n'),
  projects: () => CV.projects.map((p, i) => `${i + 1}. ${p.title} [${p.cat}]`).join('\n'),
  contact: () => `${MAIL}\n${CV.github}`,
  clear: () => { out.textContent = ''; return ''; }
};
out.textContent = 'Selamat datang di terminal. Ketik help.\n';
$('#tf').onsubmit = e => {
  e.preventDefault();
  const c = tin.value.trim().toLowerCase(); tin.value = '';
  if (!c) return;
  out.textContent += `$ ${c}\n`;
  const r = Object.hasOwn(CMD, c) ? CMD[c]() : `perintah tidak dikenal: ${c}. Ketik help.`;
  if (r) out.textContent += r + '\n';
  out.scrollTop = out.scrollHeight;
};

/* progress scroll, tombol ke atas, menu aktif */
const bar = $('#bar'), btt = $('#btt');
addEventListener('scroll', () => {
  const h = root, max = h.scrollHeight - h.clientHeight;
  bar.style.width = (max > 0 ? h.scrollTop / max * 100 : 0) + '%';
  btt.hidden = h.scrollTop < 500;
}, { passive: true });
btt.onclick = () => scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' });
const nio = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$('#links a').forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
SEC.forEach(s => nio.observe($('#' + s[0])));

/* latar topologi jaringan (node + garis) */
(function () {
  const c = $('#net'), x = c.getContext('2d'); let w, h, n = [];
  function size() {
    w = c.width = c.offsetWidth; h = c.height = c.offsetHeight;
    n = Array.from({ length: Math.min(45, w / 25 | 0) }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4 }));
  }
  function draw() {
    x.clearRect(0, 0, w, h);
    const col = getComputedStyle(root).getPropertyValue('--a').trim();
    x.strokeStyle = x.fillStyle = col;
    n.forEach((a, i) => {
      if (!RM) { a.x += a.vx; a.y += a.vy; if (a.x < 0 || a.x > w) a.vx *= -1; if (a.y < 0 || a.y > h) a.vy *= -1; }
      x.globalAlpha = .8; x.beginPath(); x.arc(a.x, a.y, 2, 0, 7); x.fill();
      for (let j = i + 1; j < n.length; j++) {
        const b = n[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) { x.globalAlpha = .25 * (1 - d / 130); x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); }
      }
    });
    if (!RM) requestAnimationFrame(draw);
  }
  size(); draw();
  addEventListener('resize', () => { size(); if (RM) draw(); });
})();

observe();
