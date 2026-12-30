const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('.slide-menu');
const menuClose = document.querySelector('.menu-close');
const menuScrim = document.querySelector('.menu-scrim');
const menuLinks = menu.querySelectorAll('a');
menu.inert = true;
document.documentElement.classList.add('motion-ready');

function setMenu(open) {
  menu.classList.toggle('open', open);
  menuScrim.classList.toggle('open', open);
  menu.setAttribute('aria-hidden', String(!open));
  menuButton.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('menu-open', open);
  menu.inert = !open;
  if (open) menuClose.focus();
  else menuButton.focus();
}

menuButton.addEventListener('click', () => setMenu(true));
menuClose.addEventListener('click', () => setMenu(false));
menuScrim.addEventListener('click', () => setMenu(false));
menuLinks.forEach(link => link.addEventListener('click', () => setMenu(false)));

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) setMenu(false);
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add(entry.target.classList.contains('motion-item') ? 'motion-visible' : 'visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: .12 });

document.querySelectorAll('.reveal,.motion-item').forEach(item => revealObserver.observe(item));

const viewer = document.querySelector('#image-viewer');
const viewerImage = viewer.querySelector('img');
const viewerClose = viewer.querySelector('.viewer-close');
const viewerPrev = viewer.querySelector('.viewer-prev');
const viewerNext = viewer.querySelector('.viewer-next');
const workButtons = [...document.querySelectorAll('[data-full]')];
let currentIndex = 0;

function showViewer(index) {
  currentIndex = (index + workButtons.length) % workButtons.length;
  const button = workButtons[currentIndex];
  viewerImage.src = button.dataset.full;
  viewerImage.alt = button.dataset.alt || '';
  if (!viewer.open) viewer.showModal();
  document.body.classList.add('viewer-open');
}

workButtons.forEach((button, index) => {
  button.addEventListener('click', () => showViewer(index));
});

function closeViewer() {
  viewer.close();
  document.body.classList.remove('viewer-open');
}

viewerClose.addEventListener('click', closeViewer);
viewerPrev.addEventListener('click', () => showViewer(currentIndex - 1));
viewerNext.addEventListener('click', () => showViewer(currentIndex + 1));
viewer.addEventListener('cancel', event => {
  event.preventDefault();
  closeViewer();
});
viewer.addEventListener('click', event => {
  if (event.target === viewer) closeViewer();
});
document.addEventListener('keydown', event => {
  if (!viewer.open) return;
  if (event.key === 'ArrowLeft') showViewer(currentIndex - 1);
  if (event.key === 'ArrowRight') showViewer(currentIndex + 1);
});

document.querySelectorAll('.contact-link').forEach(card => {
  card.addEventListener('pointerdown', () => {
    card.classList.add('touch-active');
  });
  card.addEventListener('pointerup', () => {
    card.classList.remove('touch-active');
  });
  card.addEventListener('pointercancel', () => {
    card.classList.remove('touch-active');
  });
});
