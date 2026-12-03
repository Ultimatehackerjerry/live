// Static-site scripts: mobile menu, dropdowns and client-side article search.
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
if (menu && nav) {
  const dropdowns = [...nav.querySelectorAll('details')];
  const closeNav = () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    dropdowns.forEach((item) => { item.open = false; });
  };
  menu.addEventListener('click', () => {
    if (nav.classList.contains('open')) closeNav();
    else { nav.classList.add('open'); menu.setAttribute('aria-expanded', 'true'); }
  });
  dropdowns.forEach((item) => item.addEventListener('toggle', () => {
    if (item.open) dropdowns.filter((other) => other !== item).forEach((other) => { other.open = false; });
  }));
  document.addEventListener('click', (event) => { if (!event.target.closest('.site-header')) closeNav(); });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const expanded = dropdowns.find((item) => item.open && item.contains(document.activeElement));
    if (expanded) { expanded.open = false; expanded.querySelector('summary')?.focus(); }
    else if (nav.classList.contains('open')) { closeNav(); menu.focus(); }
  });
}

// Article search: filters the cards already on the page (no server needed).
const search = document.querySelector('form[role="search"]');
if (search) {
  const field = search.querySelector('input[name="q"]');
  const count = document.querySelector('.listing-tools p');
  const cards = [...document.querySelectorAll('.article-card')];
  const noun = (n) => (n === 1 ? 'article' : 'articles');
  const apply = () => {
    const terms = field.value.toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    cards.forEach((card) => {
      const match = terms.every((term) => card.textContent.toLowerCase().includes(term));
      card.hidden = !match;
      if (match) shown += 1;
    });
    if (count) count.textContent = `${shown} ${noun(shown)}${terms.length ? ' found' : ''}`;
  };
  field.addEventListener('input', apply);
  search.addEventListener('submit', (event) => { event.preventDefault(); apply(); });
  const initial = new URLSearchParams(location.search).get('q');
  if (initial) { field.value = initial; apply(); }
}
