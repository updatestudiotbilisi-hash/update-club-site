const designTheme = new URLSearchParams(location.search).get('design');
if (designTheme !== 'classic') document.documentElement.classList.add('theme-ornament');

for (const link of document.querySelectorAll('.languages a')) {
  const url = new URL(link.href);
  link.addEventListener('click', () => {
    url.hash = location.hash;
    if (designTheme) url.searchParams.set('design', designTheme);
    link.href = url.href;
  });
}
const video = document.querySelector('.film video');
let started = false;
const motion = matchMedia('(prefers-reduced-motion: reduce)');
new IntersectionObserver(([entry]) => {
  if (started || !entry.isIntersecting || motion.matches) return;
  video.play().then(() => { started = true; }).catch(() => {});
}, { threshold: .25 }).observe(video);

const heroVideo = document.querySelector('.hero-video');
let heroVisible = false;
function syncHero() {
  if (motion.matches || !heroVisible) {
    heroVideo.pause();
    return;
  }
  if (!heroVideo.hasAttribute('src')) {
    heroVideo.src = matchMedia('(max-width: 760px)').matches
      ? heroVideo.dataset.mobile : heroVideo.dataset.desktop;
  }
  heroVideo.play().catch(() => {});
}
new IntersectionObserver(([entry]) => {
  heroVisible = entry.isIntersecting;
  syncHero();
}).observe(heroVideo);
motion.addEventListener('change', syncHero);

const revealSections = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    if (!motion.matches) entry.target.classList.add('arrived');
    revealSections.unobserve(entry.target);
  }
}, {threshold: .12});
for (const section of document.querySelectorAll('.design, .block')) {
  revealSections.observe(section);
}
