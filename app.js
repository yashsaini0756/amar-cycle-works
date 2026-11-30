(() => {
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menuButton.textContent = open ? '×' : '☰';
    });
    nav.addEventListener('click', event => {
      if (event.target.closest('a')) {
        nav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.textContent = '☰';
      }
    });
  }

  const list = document.querySelector('#directory-list');
  if (!list) return;
  const items = [...list.querySelectorAll('.directory-item')];
  const search = document.querySelector('#page-search');
  const count = document.querySelector('#result-count');
  const empty = document.querySelector('#empty-search');
  const directoryTitle = document.querySelector('#directory h2');
  const pills = [...document.querySelectorAll('.filter-pill')];
  let activeKind = 'all';
  if (directoryTitle) directoryTitle.textContent = `Explore all ${items.length} topic pages`;

  function update() {
    const query = (search?.value || '').trim().toLowerCase();
    let visible = 0;
    for (const item of items) {
      const matchesKind = activeKind === 'all' || item.dataset.kind === activeKind;
      const matchesText = !query || item.dataset.search.includes(query);
      const show = matchesKind && matchesText;
      item.hidden = !show;
      if (show) visible++;
    }
    if (count) count.textContent = String(visible);
    if (empty) empty.hidden = visible !== 0;
  }

  search?.addEventListener('input', update);
  pills.forEach(pill => pill.addEventListener('click', () => {
    activeKind = pill.dataset.kind || 'all';
    pills.forEach(other => other.classList.toggle('active', other === pill));
    update();
  }));
  document.querySelectorAll('[data-filter-jump]').forEach(link => link.addEventListener('click', () => {
    activeKind = link.dataset.filterJump || 'all';
    const target = pills.find(pill => pill.dataset.kind === activeKind);
    pills.forEach(pill => pill.classList.toggle('active', pill === target));
    update();
  }));
  update();
})();
