(() => {
  const find = selector => document.querySelector(selector);
  const root = document.documentElement;
  const theme = find('#theme');
  const menu = find('#toggle');
  const nav = find('nav');
  const header = find('header');
  const links = [...nav.querySelectorAll('a')];
  find('#year').textContent = new Date().getFullYear();

  function describeTheme() {
    theme.setAttribute('aria-label', root.dataset.theme === 'light'
      ? 'Switch to dark theme' : 'Switch to light theme');
  }
  describeTheme();
  theme.onclick = () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    describeTheme();
    try { localStorage.setItem('portfolio-theme', root.dataset.theme); }
    catch { /* Keep the selected theme for this page. */ }
  };

  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
    if (open) links[0].focus();
  }
  menu.onclick = () => setMenu(!nav.classList.contains('open'));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) setMenu(false);
  });
  header.addEventListener('focusout', event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
  });
  matchMedia('(min-width:1060px)').addEventListener('change', () => setMenu(false));
  theme.hidden = menu.hidden = false;
  root.classList.add('ready');

  const sections = [...document.querySelectorAll('section[id]')];
  function highlight(id) {
    for (const link of links) {
      if (link.hash === '#' + id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  if (!sections.length && find('.detail small')) highlight('projects');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.classList.add('reveal');
      }
    });
    sections.slice(1).forEach(section => observer.observe(section));
  }
  let pending = false;
  function updateNavigation() {
    pending = false;
    header.classList.toggle('scrolled', scrollY > 8);
    if (!sections.length) return;
    const current = sections.filter(section => section.getBoundingClientRect().top <= innerHeight * .32 + 60).pop();
    highlight(current?.id === 'resume' ? 'education' : scrollY + innerHeight >= root.scrollHeight - 3 ? 'contact' : current?.id || 'home');
  }
  window.addEventListener('scroll', () => {
    if (!pending) requestAnimationFrame(updateNavigation);
    pending = true;
  }, {passive:true});
  updateNavigation();

  // Cards remain readable and linkable without JavaScript.
  const cards = [...document.querySelectorAll('.project')];
  if (cards.length) {
    const categories = card => card.dataset.category.split(', ');
    const search = find('[type=search]');
    const filters = find('#filters');
    let active = 'All';
    function filter() {
      for (const button of filters.children) {
        button.setAttribute('aria-pressed', String(button.textContent === active));
      }
      const query = search.value.trim().toLowerCase();
      let count = 0;
      for (const card of cards) {
        card.hidden = !(active === 'All' || categories(card).includes(active))
          || !card.textContent.toLowerCase().includes(query);
        if (!card.hidden) count++;
      }
      find('#results').textContent = count ? count + (count === 1 ? ' project' : ' projects')
        : 'No matching projects. Try All or clear the search.';
    }
    for (const group of new Set(['All', ...cards.flatMap(categories)])) {
      const button = document.createElement('button');
      button.textContent = group;
      button.onclick = () => { active = group; filter(); };
      filters.append(button);
    }
    search.oninput = filter;
    find('#tools').hidden = false;
    filter();
  }

  const form = find('form');
  if (!form) return;
  const fields = [...form.querySelectorAll('input,textarea')];
  for (const field of fields) {
    const error = document.createElement('small');
    error.id = field.name + '-error';
    field.after(error);
    field.setAttribute('aria-describedby', error.id);
    field.oninput = () => {
      field.removeAttribute('aria-invalid');
      error.textContent = '';
      error.className = '';
    };
  }
  form.noValidate = true;
  form.onsubmit = event => {
    event.preventDefault();
    let first;
    for (const field of fields) {
      if (field.value.trim() && field.validity.valid) continue;
      first ??= field;
      field.setAttribute('aria-invalid','true');
      const error = find('#' + field.name + '-error');
      error.textContent = field.validationMessage || 'Please enter a value.';
      error.className = 'error';
    }
    if (first) return first.focus();
    const data = new FormData(form);
    const body = data.get('message') + '\n\n' + data.get('sender') + '\n' + data.get('email');
    find('form [role=status]').textContent = 'Send the draft in your email app. If it did not open, use the email link.';
    location.href = find('#contact a').href + '?subject=' + encodeURIComponent(data.get('subject'))
      + '&body=' + encodeURIComponent(body);
  };
  form.hidden = false;
})();
