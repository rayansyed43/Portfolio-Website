(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#nav-links');
  const mobile = window.matchMedia('(max-width: 760px)');
  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-collapsed', mobile.matches && !open);
  }
  if (menu && nav) {
    const syncMenu = () => {
      menu.hidden = !mobile.matches;
      setMenu(!mobile.matches);
    };
    syncMenu();
    mobile.addEventListener('change', syncMenu);
    menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', event => { if (mobile.matches && event.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && mobile.matches && menu.getAttribute('aria-expanded') === 'true') {
        setMenu(false); menu.focus();
      }
    });
    const links = [...nav.querySelectorAll('a[href^="#"]')];
    const sections = links.map(a => document.getElementById(a.hash.slice(1))).filter(Boolean);
    function updateSection() {
      const offset = mobile.matches ? 105 : 95;
      let active = sections[0];
      for (const section of sections) if (section.getBoundingClientRect().top <= offset) active = section;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) active = sections[sections.length - 1];
      links.forEach(a => {
        if (a.hash === '#' + active.id) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    }
    window.addEventListener('scroll', updateSection, { passive: true });
    window.addEventListener('resize', updateSection);
    updateSection();
  }
})();
