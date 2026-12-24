(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#nav-links');
  const mobile = window.matchMedia('(max-width: 750px)');
  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-collapsed', mobile.matches && !open);
  }
  function syncMenu() {
    menu.hidden = !mobile.matches;
    setMenu(!mobile.matches);
  }
  if (menu && nav) {
    syncMenu();
    mobile.addEventListener('change', syncMenu);
    menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', event => {
      if (mobile.matches && event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && mobile.matches && menu.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menu.focus();
      }
    });
  }
  const filters = document.querySelector('#filters');
  const count = document.querySelector('#project-count');
  const cards = [...document.querySelectorAll('.project-card')];
  if (filters && count && cards.length) {
    filters.hidden = false;
    function filterProjects(category) {
      let visible = 0;
      for (const card of cards) {
        card.hidden = category !== 'all' && !card.dataset.category.split(' ').includes(category);
        if (!card.hidden) visible++;
      }
      for (const button of filters.querySelectorAll('button')) {
        button.setAttribute('aria-pressed', String(button.dataset.filter === category));
      }
      count.textContent = visible + (visible === 1 ? ' project' : ' projects');
    }
    filters.addEventListener('click', event => {
      const button = event.target.closest('button[data-filter]');
      if (button) filterProjects(button.dataset.filter);
    });
    filterProjects('all');
  }
})();
