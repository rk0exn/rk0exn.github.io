const isJapanese = (navigator.language || '').toLowerCase().startsWith('ja');
const defaultPage = isJapanese ? 'home' : 'home-en';
const siteTitle = "rk0exn's homepage";
// The allowlist prevents arbitrary module paths; imports happen only on navigation.
const routes = new Set(['home', 'home-en', 'noiser', 'BinEdit', 'BinEdit-en']);
const redirects = {
  template: './Templates/TemplateHost.html',
  bsodMaker: 'https://youtu.be/dQw4w9WgXcQ',
};
const main = document.getElementById('mainContent');
const loader = document.getElementById('pageLoader');
const navLinks = document.querySelectorAll('.nav-link[data-page]');
const menu = document.getElementById('navLinks');
const hamburger = document.getElementById('navHamburger');
const widgetSlot = document.getElementById('widgetSlot');
const widgetScript = document.getElementById('widgetScript');
const widgetNote = document.getElementById('widgetNote');
const pages = new Map();
let navigation = 0;
let loadingTimer;
let currentPage = null;

if (!isJapanese) {
  const home = document.getElementById('home');
  document.getElementById('brandLink').href = home.href = '#home-en';
  home.textContent = 'Profile';
  document.getElementById('discordItem').hidden = true;
}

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

function showPage(id, page) {
  if (currentPage && currentPage !== page) {
    currentPage.content.uninit?.();
  }

  if (!page.nodes) {
    const template = document.createElement('template');
    template.innerHTML = page.content.html;
    page.nodes = Array.from(template.content.childNodes);
  }
  main.replaceChildren(...page.nodes);
  main.removeAttribute('aria-busy');
  document.documentElement.lang = id.endsWith('-en') ? 'en' : 'ja';
  document.title = page.content.title ? `${page.content.title} - ${siteTitle}` : siteTitle;

  page.content.init?.();
  currentPage = page;
}

async function navigate() {
  const version = ++navigation;
  const id = location.hash.slice(1).trim() || defaultPage;
  clearTimeout(loadingTimer);
  closeMenu();

  if (Object.prototype.hasOwnProperty.call(redirects, id)) {
    location.replace(redirects[id]);
    return;
  }
  if (!routes.has(id)) {
    location.replace(`#${defaultPage}`);
    return;
  }

  widgetSlot.hidden = id === 'home-en';

  navLinks.forEach(link => {
    const active = link.dataset.page === id ||
      (link.id === 'home' && (id === 'home' || id === 'home-en'));
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  const page = loadPage(id);
  if (page.content) {
    showPage(id, page);
    return;
  }

  main.setAttribute('aria-busy', 'true');
  loadingTimer = setTimeout(() => {
    if (version === navigation) main.replaceChildren(loader);
  }, 150);
  try {
    await page.promise;
    if (version === navigation) showPage(id, page);
  } catch (error) {
    if (version !== navigation) return;
    console.error(`Failed to load page "${id}":`, error);
    document.title = siteTitle;
    main.removeAttribute('aria-busy');
    main.innerHTML = `<div class="intro-container"><p>${isJapanese ? 'ページの読み込みに失敗しました。再読み込みしてください。' : 'Failed to load the page. Please reload.'}</p></div>`;
  } finally {
    if (version === navigation) clearTimeout(loadingTimer);
  }
}

function widgetStatus() {
  const state = widgetScript.dataset.adringState;
  if (!state) return 'blocked';
  if (state === 'empty' || state === 'excluded') return 'none';
  if (state === 'error') return 'blocked';
  const host = widgetScript.nextElementSibling;
  if (!host?.dataset.adringWidget || host.dataset.adringState === 'loading') return 'pending';
  return getComputedStyle(host).display === 'none' ? 'blocked' : 'ok';
}

function watchWidget() {
  widgetNote.textContent = isJapanese
    ? '広告ブロック機能が有効になっている場合は、このサイトでの解除にご協力いただけると助かります。'
    : 'If you are using an ad blocker, please consider disabling it for this site.';
  const started = Date.now();
  const timer = setInterval(() => {
    let status = widgetStatus();
    if (status === 'pending' && Date.now() - started > 10000) status = 'blocked';
    if (status === 'pending') return;
    clearInterval(timer);
    widgetNote.hidden = status !== 'blocked';
  }, 500);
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
if (document.readyState === 'complete') watchWidget();
else window.addEventListener('load', watchWidget);
navigate();
