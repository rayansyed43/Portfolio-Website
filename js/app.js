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
})();
