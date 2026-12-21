const hero = document.querySelector('.hero');
const sky = hero.querySelector('.sky');
const slides = hero.querySelector('.slides');
const [toggle, previous, next] = slides.querySelectorAll('button');
const bar = slides.querySelector('i');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const names = ['earth', 'atlas-0', 'currents', 'echo', 'arbor',
  'sky-1', 'prism', 'strata', 'chords', 'observatory'];
const labels = document.documentElement.lang === 'ja'
  ? ['自動再生', '一時停止'] : ['Play slideshow', 'Pause slideshow'];
let current = 0;
let playing = !motion.matches;
let visible = true;
let timer;
let pending = 0;
const number = n => String(n).padStart(2, '0');

function schedule() {
  clearTimeout(timer);
  toggle.setAttribute('aria-label', labels[Number(playing)]);
  toggle.classList.toggle('playing', playing);
  bar.getAnimations().forEach(animation => animation.cancel());
  if (!playing || !visible || document.hidden) return;
  if (!motion.matches) {
    bar.animate([{transform:'scaleX(0)'}, {transform:'scaleX(1)'}],
      {duration:8000, fill:'forwards'});
  }
  timer = setTimeout(() => move(1), 8000);
}

async function move(step) {
  clearTimeout(timer);
  const id = ++pending;
  const index = (current + step + names.length) % names.length;
  const old = sky.querySelector('.active');
  const img = new Image();
  img.alt = '';
  img.src = new URL(names[index] + '.webp', old.src);
  try {
    await img.decode();
  } catch {
    if (id === pending) schedule();
    return;
  }
  if (id !== pending) return;
  current = index;
  old.getAnimations().forEach(animation => animation.finish());
  sky.replaceChildren(old, img);
  old.classList.remove('active');
  img.className = 'active';
  if (!motion.matches) {
    img.animate([
      {opacity:0, transform:'scale(1.045) translateX(' + step * 0.6 + '%)'},
      {opacity:1, transform:playing ? 'scale(1.015)' : 'scale(1)', offset:playing ? .18 : .98},
      {opacity:1, transform:'scale(1)'}
    ], {duration:playing ? 8200 : 600, easing:'linear'});
  }
  slides.querySelector('output').value = number(current + 1) + ' / ' + names.length;
  schedule();
}

function play(value) {
  playing = value;
  pending++;
  if (!value) sky.querySelector(".active").getAnimations().forEach(a => a.finish());
  schedule();
}

toggle.onclick = () => play(!playing);
previous.onclick = () => move(-1);
next.onclick = () => move(1);
let start;
hero.addEventListener('touchstart', e => {
  start = e.touches.length === 1 ? e.touches[0] : null;
}, {passive:true});
hero.addEventListener('touchend', e => {
  if (!start) return;
  const end = e.changedTouches[0];
  const dx = start.clientX - end.clientX;
  if (Math.abs(dx) > Math.max(55, Math.abs(start.clientY - end.clientY) * 2))
    move(Math.sign(dx));
  start = null;
});
motion.onchange = () => play(!motion.matches);
document.addEventListener('visibilitychange', schedule);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  schedule();
}).observe(hero);
slides.hidden = false;
schedule();
