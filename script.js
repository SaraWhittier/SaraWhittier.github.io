// Navigation. Without JavaScript the links stay visible, even on small screens.
const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
document.body.classList.add('enhanced');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open);
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});

// A project can have several disciplines. Use matching data-tags in projects.html.
const filters = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('[data-tags]');
if (filters.length) {
  function filterCards() {
    const hash = location.hash.slice(1);
    const active = [...filters].some(button => button.dataset.filter === hash) ? hash : 'all';
    filters.forEach(button => button.setAttribute('aria-pressed', button.dataset.filter === active));
    let count = 0;
    cards.forEach(card => {
      card.hidden = active !== 'all' && !card.dataset.tags.split(' ').includes(active);
      if (!card.hidden) count++;
    });
    document.querySelector('#count').textContent = count + (count === 1 ? ' project' : ' projects');
  }
  filters.forEach(button => button.addEventListener('click', () => {
    location.hash = button.dataset.filter;
    filterCards();
  }));
  window.addEventListener('hashchange', filterCards);
  filterCards();
}

// The arrows change the home page image only when someone presses them.
const landscape = document.querySelector('#landscape');
if (landscape) {
  const scenes = [
    ['ridge.webp', 'A hiker overlooking forested mountain ridges'],
    ['swamp.webp', 'Cypress trees in evening light'],
    ['stream.webp', 'A rocky stream in a forest']
  ];
  let current = 0;
  document.querySelectorAll('[data-slide]').forEach(button => {
    button.addEventListener('click', () => {
      current = (current + Number(button.dataset.slide) + scenes.length) % scenes.length;
      const [image, label] = scenes[current];
      landscape.src = 'assets/' + image;
      landscape.alt = 'Illustration. ' + label;
      landscape.classList.toggle('closeup', current !== 0);
      document.querySelector('#slide-number').textContent = String(current + 1).padStart(2, '0');
      document.querySelector('#scene-name').textContent = label;
    });
  });
}

// The gallery opens a native dialog with Escape and arrow-key support.
const viewer = document.querySelector('dialog');
if (viewer) {
  const photos = [...document.querySelectorAll('.photo')];
  let selected;
  function showPhoto(index) {
    selected = (index + photos.length) % photos.length;
    const link = photos[selected];
    const image = viewer.querySelector('img');
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    viewer.querySelector('p').textContent = link.textContent.trim();
  }
  photos.forEach((link, index) => link.addEventListener('click', event => {
    event.preventDefault();
    showPhoto(index);
    viewer.showModal();
  }));
  viewer.querySelector('.close').onclick = () => viewer.close();
  viewer.querySelector('.previous').onclick = () => showPhoto(selected - 1);
  viewer.querySelector('.next').onclick = () => showPhoto(selected + 1);
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showPhoto(selected - 1);
    if (event.key === 'ArrowRight') showPhoto(selected + 1);
  });
}
