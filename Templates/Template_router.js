const defaultPage = 'Template';
const siteTitle = 'n0xa.f5.si - TemplateHost';
// Only listed pages can be loaded, and only when navigation occurs.
const routes = new Set(['Template', 'page2']);
const main = document.getElementById('mainContent');
const loader = document.getElementById('pageLoader');
const navLinks = document.querySelectorAll('.nav-link[data-page]');
const menu = document.getElementById('navLinks');
const hamburger = document.getElementById('navHamburger');
const pages = new Map();
let navigation = 0;
let loadingTimer;

function closeMenu() {
  menu.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
}

function loadPage(id) {
  if (!pages.has(id)) {
    const page = {};
    page.promise = import(`./content_${id}.js`).then(({ default: content }) => {
      page.content = content;
      return page;
    }).catch(error => {
      pages.delete(id);
      throw error;
    });
    pages.set(id, page);
  }
  return pages.get(id);
}

function showPage(page) {
  if (!page.nodes) {
    const template = document.createElement('template');
    template.innerHTML = page.content.html;
    page.nodes = Array.from(template.content.childNodes);
  }
  main.replaceChildren(...page.nodes);
  main.removeAttribute('aria-busy');
  document.title = page.content.title ? `${siteTitle} - ${page.content.title}` : siteTitle;
}

async function navigate() {
  const version = ++navigation;
  const id = location.hash.slice(1).trim() || defaultPage;
  clearTimeout(loadingTimer);
  closeMenu();

  if (!routes.has(id)) {
    location.replace(`#${defaultPage}`);
    return;
  }

  navLinks.forEach(link => {
    const active = link.dataset.page === id;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  const page = loadPage(id);
  if (page.content) {
    showPage(page);
    return;
  }

  main.setAttribute('aria-busy', 'true');
  loadingTimer = setTimeout(() => {
    if (version === navigation) main.replaceChildren(loader);
  }, 150);
  try {
    await page.promise;
    if (version === navigation) showPage(page);
  } catch (error) {
    if (version !== navigation) return;
    console.error(`Failed to load page "${id}":`, error);
    document.title = siteTitle;
    main.removeAttribute('aria-busy');
    main.innerHTML = '<div class="intro-container"><p>ページの読み込みに失敗しました。再読み込みしてください。</p></div>';
  } finally {
    if (version === navigation) clearTimeout(loadingTimer);
  }
}

hamburger.addEventListener('click', () => {
  hamburger.setAttribute('aria-expanded', String(menu.classList.toggle('open')));
});
menu.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && hamburger.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    hamburger.focus();
  }
});
window.addEventListener('hashchange', navigate);
navigate();
