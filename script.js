(() => {
  const articles = [...document.querySelectorAll('.publication')];
  const search = document.querySelector('#publication-search');
  const filters = [...document.querySelectorAll('[data-filter]')];
  const count = document.querySelector('#publication-count');
  const empty = document.querySelector('#publication-empty');
  let selected = 'all';

  function filterPublications() {
    const query = search.value.trim().toLocaleLowerCase();
    let visible = 0;
    articles.forEach(article => {
      const matchesFilter = selected === 'all' || (selected === 'lead' ? article.dataset.lead === 'true' : article.dataset.year === selected);
      const matchesSearch = article.textContent.toLocaleLowerCase().includes(query);
      article.hidden = !(matchesFilter && matchesSearch);
      if (!article.hidden) visible += 1;
    });
    count.textContent = `显示 ${visible} 篇论文`;
    empty.hidden = visible > 0;
  }

  document.querySelector('#publication-controls').hidden = false;
  count.hidden = false;
  filters.forEach(button => button.addEventListener('click', () => {
    selected = button.dataset.filter;
    filters.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    filterPublications();
  }));
  search.addEventListener('input', filterPublications);

  const copy = document.querySelector('#copy-email');
  const status = document.querySelector('#copy-status');
  if (navigator.clipboard && window.isSecureContext) {
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('hongdeng@nsmc.edu.cn');
        status.textContent = '邮箱已复制';
      } catch {
        status.textContent = '请长按或选中上方邮箱复制';
      }
    });
  }

  const links = [...document.querySelectorAll('.site-header nav a')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) links.forEach(link => link.classList.toggle('active', link.hash === `#${entry.target.id}`));
      });
    }, {rootMargin: '-15% 0px -65% 0px', threshold: 0});
    links.forEach(link => {
      const section = document.querySelector(link.hash);
      if (section) observer.observe(section);
    });
  }
})();
