const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
const compact = window.matchMedia('(max-width: 760px)');

function setMenu(open) {
  menu.hidden = !compact.matches;
  nav.hidden = compact.matches && !open;
  menu.setAttribute('aria-expanded', String(compact.matches && open));
}

if (menu && nav) {
  setMenu(false);
  compact.addEventListener('change', () => setMenu(false));
  menu.addEventListener('click', () => setMenu(nav.hidden));
  nav.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || !compact.matches) return;
    setMenu(false);
    const target = document.getElementById(link.hash.slice(1));
    if (target) {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !compact.matches || nav.hidden) return;
    setMenu(false);
    menu.focus();
  });
}

const filters = document.querySelector('.filters');
const buttons = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('.story');
const storyGrid = document.querySelector('.story-grid');
const storyStatus = document.getElementById('story-status');

function filterStories(category) {
  let count = 0;
  buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
  cards.forEach(card => {
    card.hidden = category !== 'all' && card.dataset.category !== category;
    if (!card.hidden) count++;
  });
  storyGrid.classList.toggle('is-filtered', category !== 'all');
  storyStatus.textContent = `Showing ${count} ${count === 1 ? 'story' : 'stories'}.`;
}

if (filters && storyGrid && storyStatus) {
  filters.hidden = false;
  buttons.forEach(button => button.addEventListener('click', () => filterStories(button.dataset.filter)));
  document.querySelectorAll('[data-story-link]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      filterStories(link.dataset.storyLink);
    });
  });
}

document.getElementById('year').textContent = new Date().getFullYear();
