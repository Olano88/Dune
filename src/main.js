import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/visualizations.css';
import './styles/quiz.css';
import './styles/responsive.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createDetailPanel } from './components/detail-panel.js';
import { createSearch } from './components/search.js';
import { entityTypes, getEntity, matchesPart, sections, normalizePart } from './data/index.js';
import { navigate, parseRoute, getStoredPart, hasPartPreference, setStoredPart, routeHash } from './router.js';
import { icon, renderPartSelector } from './utils/dom.js';
import { renderCharacters } from './views/characters.js';
import { renderConcepts } from './views/concepts.js';
import { renderFactions } from './views/factions.js';
import { renderHome } from './views/home.js';
import { renderPaul } from './views/paul.js';
import { renderStory } from './views/story.js';
import { renderQuiz } from './views/quiz.js';
import { renderTimeline } from './views/timeline.js';
import { renderUniverse } from './views/universe.js';

gsap.registerPlugin(ScrollTrigger);

const app = document.querySelector('#app');
app.innerHTML = `
  <header class="site-header">
    <div class="site-header__inner">
      <button class="brand" data-goto-route="inicio" aria-label="Dune, volver al inicio"><span class="brand__sigil" aria-hidden="true">◈</span><span class="brand__name">DUNE</span><span class="brand__division">/</span><span class="brand__descriptor">EXPLORADOR<br>VISUAL · 2021-2024</span></button>
      <nav class="main-nav" id="main-navigation" aria-label="Navegación principal"><div class="menu-part-switch" id="menu-part-switch"></div>${sections.filter((section) => section.id !== 'inicio').map((section) => `<a href="#/${section.id}" data-nav-section="${section.id}"><span>${section.index}</span>${section.label}</a>`).join('')}</nav>
      <div class="header-part-switch" id="header-part-switch"></div>
      <div class="site-header__actions"><button class="search-trigger" data-open-search aria-label="Buscar en el archivo">${icon('search')}<span>Buscar</span><kbd>Ctrl K</kbd></button></div>
      <button class="menu-trigger" aria-label="Abrir menú" aria-controls="main-navigation" aria-expanded="false">${icon('menu')}</button>
    </div>
    <div class="site-header__progress"><span></span></div>
  </header>
  <div class="mobile-location"><span id="mobile-location-index">00</span><strong id="mobile-location-title">Explorador visual</strong><button data-open-search aria-label="Buscar">${icon('search')}</button></div>
  <main id="main-content" tabindex="-1"></main>
  <footer class="site-footer"><div class="page-shell"><div class="site-footer__top"><button class="brand brand--footer" data-goto-route="inicio"><span class="brand__sigil">◈</span><span class="brand__name">DUNE</span></button><p>Una enciclopedia visual para comprender las películas,<br>sus fuerzas políticas y el viaje de Paul Atreides.</p><button class="back-top" data-back-top>Volver arriba ↑</button></div><div class="site-footer__bottom"><p><strong>Alcance:</strong> <em>Dune</em> (2021) y <em>Dune: Parte Dos</em> (2024), con spoilers visibles y avisados. Las lecturas interpretativas están señaladas.</p><p>Proyecto educativo no oficial · Ilustraciones vectoriales originales · Dune © sus respectivos titulares.</p></div></div></footer>
  <dialog class="entity-dialog" aria-labelledby="entity-dialog-title"><div class="entity-dialog__header"><div><p class="entity-dialog__kicker"></p><h2 class="entity-dialog__title" id="entity-dialog-title"></h2></div><button class="icon-button" data-close-dialog aria-label="Cerrar ficha">${icon('close')}</button></div><div class="entity-dialog__body"><div class="entity-dialog__content"></div></div><div class="entity-dialog__footer"><span>EXPLORADOR VISUAL · DUNE 2021-2024</span><span>ESC PARA CERRAR</span></div></dialog>
  <dialog class="search-dialog" aria-labelledby="search-title"><div class="search-dialog__box"><div class="search-dialog__header"><span>${icon('search')}</span><input type="search" placeholder="Personaje, facción, acontecimiento o concepto..." aria-label="Buscar en el archivo" autocomplete="off" /><button class="icon-button" data-close-search aria-label="Cerrar búsqueda">${icon('close')}</button></div><div class="search-dialog__meta"><h2 id="search-title">Buscar en el archivo</h2><span class="search-dialog__count"></span></div><div class="search-dialog__results" role="listbox" aria-label="Resultados"></div><div class="search-dialog__footer"><span><kbd>↑</kbd><kbd>↓</kbd> para navegar</span><span><kbd>Enter</kbd> para abrir</span><span><kbd>Esc</kbd> para cerrar</span></div></div></dialog>
  <div class="toast" role="status" aria-live="polite"></div>`;

const main = document.querySelector('#main-content');
const entityDialog = document.querySelector('.entity-dialog');
const searchDialog = document.querySelector('.search-dialog');
const renderers = { inicio: renderHome, universo: renderUniverse, facciones: renderFactions, personajes: renderCharacters, cronologia: renderTimeline, historia: renderStory, conceptos: renderConcepts, paul: renderPaul, test: renderQuiz };
let currentSection = null;
let currentPart = getStoredPart();
let cleanupView = () => {};
let animationContext = null;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function syncPartSelector() {
  const selector = renderPartSelector(currentPart, { compact: true });
  document.querySelector('#header-part-switch').innerHTML = selector;
  document.querySelector('#menu-part-switch').innerHTML = `<p>Película</p>${selector}`;
}

function setPart(part, { rerender = true } = {}) {
  currentPart = normalizePart(part);
  setStoredPart(currentPart);
  syncPartSelector();
  const route = parseRoute();
  const nextHash = routeHash(route.section, route.entity, { part: currentPart }).slice(1);
  if (window.location.hash.replace(/^#/, '') !== nextHash) {
    window.history.replaceState(null, '', `#${nextHash}`);
  }
  if (rerender) renderSection(true);
}

function openEntity(type, id) {
  if (!canOpenEntity({ type, id })) return;
  const route = parseRoute();
  if (route.entity?.type === type && route.entity?.id === id) detailPanel.open(type, id, currentPart);
  else navigate(currentSection || 'inicio', { type, id }, { part: currentPart, ancla: route.anchor });
}

function canOpenEntity({ type, id }) {
  const item = getEntity(type, id);
  return item && matchesPart(item, currentPart);
}

function scrollToAnchor(anchor, behavior = 'auto') {
  const target = document.getElementById(anchor);
  if (target && main.contains(target)) target.scrollIntoView({ behavior, block: 'start' });
}

function selectAnchor(anchor) {
  closePageIndexSheet();
  history.replaceState(null, '', routeHash(currentSection, null, { part: currentPart, ancla: anchor }));
  scrollToAnchor(anchor, reducedMotion.matches ? 'auto' : 'smooth');
}

const menuTrigger = document.querySelector('.menu-trigger');
const mainNav = document.querySelector('.main-nav');
const desktopNavigation = window.matchMedia('(min-width: 1101px)');

function closeMobileMenu({ restoreFocus = false } = {}) {
  const wasOpen = mainNav.classList.contains('is-open');
  mainNav.classList.remove('is-open');
  menuTrigger.setAttribute('aria-expanded', 'false');
  menuTrigger.setAttribute('aria-label', 'Abrir menú');
  menuTrigger.innerHTML = icon('menu');
  document.body.classList.remove('menu-open');
  main.inert = false;
  document.querySelector('.site-footer').inert = false;
  if (restoreFocus && wasOpen) menuTrigger.focus();
}

function openMobileMenu() {
  mainNav.classList.add('is-open');
  menuTrigger.setAttribute('aria-expanded', 'true');
  menuTrigger.setAttribute('aria-label', 'Cerrar menú');
  menuTrigger.innerHTML = icon('close');
  document.body.classList.add('menu-open');
  main.inert = true;
  document.querySelector('.site-footer').inert = true;
  mainNav.scrollTop = 0;
  mainNav.querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true });
}

const detailPanel = createDetailPanel(entityDialog, {
  onClose() {
    const route = parseRoute();
    if (route.entity) navigate(route.section, null, { part: currentPart, ancla: route.anchor });
  },
  onGoSection(section, anchor) { navigate(section, null, { part: currentPart, ancla: anchor }); },
});
const search = createSearch(searchDialog, {
  getPart: () => currentPart,
  onSelect(type, id) { navigate(entityTypes[type].section, { type, id }, { part: currentPart }); },
});

function setupAnimations() {
  animationContext?.revert();
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  if (reducedMotion.matches) return;
  animationContext = gsap.context(() => {
    const heroItems = main.querySelectorAll('[data-hero-item]');
    if (heroItems.length) gsap.from(heroItems, { y: 28, autoAlpha: 0, duration: 1.1, stagger: 0.12, ease: 'power3.out', clearProps: 'transform' });
    main.querySelectorAll('[data-reveal]').forEach((element) => {
      gsap.from(element, { y: 26, autoAlpha: 0, duration: 0.85, ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 92%', once: true }, clearProps: 'transform,opacity,visibility' });
    });
  }, main);
}

function renderSection(force = false) {
  closePageIndexSheet();
  const route = parseRoute();
  const sectionChanged = currentSection !== route.section;
  if (!sectionChanged && !force) return;
  cleanupView();
  animationContext?.revert();
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  currentSection = route.section;
  main.innerHTML = '';
  main.dataset.section = currentSection;
  cleanupView = renderers[currentSection](main, { onSelect: openEntity, part: currentPart, selectAnchor, showPartPrompt: !hasPartPreference() }) || (() => {});
  const section = sections.find((item) => item.id === currentSection);
  document.title = `${section.id === 'inicio' ? 'DUNE — Explorador visual' : `${section.label} — DUNE · Explorador visual`}`;
  document.querySelectorAll('[data-nav-section]').forEach((link) => {
    const active = link.dataset.navSection === currentSection;
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
    link.setAttribute('href', routeHash(link.dataset.navSection, null, { part: currentPart }));
  });
  document.querySelector('#mobile-location-index').textContent = section.index;
  document.querySelector('#mobile-location-title').textContent = section.title;
  main.querySelectorAll('[data-page-index-link]').forEach((link) => {
    const anchor = link.hash.slice(1);
    link.dataset.pageIndexLink = anchor;
    link.href = routeHash(currentSection, null, { part: currentPart, ancla: anchor });
  });
  closeMobileMenu();
  if (sectionChanged && !route.anchor) window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  setupAnimations();
}

function handleRoute() {
  const route = parseRoute();
  const nextPart = route.part || getStoredPart();
  const partChanged = nextPart !== currentPart;
  if (partChanged) { currentPart = normalizePart(nextPart); setStoredPart(currentPart); }
  syncPartSelector();
  renderSection(partChanged);
  if (route.entity && canOpenEntity(route.entity)) {
    detailPanel.open(route.entity.type, route.entity.id, currentPart);
  } else {
    if (route.entity) history.replaceState(null, '', routeHash(route.section, null, { part: currentPart, ancla: route.anchor }));
    if (entityDialog.open) detailPanel.close();
    if (route.anchor) requestAnimationFrame(() => scrollToAnchor(route.anchor));
  }
}

function closePageIndexSheet() {
  const sheet = document.querySelector('[data-page-index-sheet]');
  const fab = document.querySelector('[data-page-index-fab]');
  if (sheet) sheet.hidden = true;
  if (fab) fab.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('index-open');
}
function openPageIndexSheet() {
  const sheet = document.querySelector('[data-page-index-sheet]');
  const fab = document.querySelector('[data-page-index-fab]');
  if (!sheet) return;
  sheet.hidden = false;
  fab?.setAttribute('aria-expanded', 'true');
  document.body.classList.add('index-open');
  sheet.querySelector('[data-page-index-close]')?.focus();
}
function closeTermTips(except = null) {
  document.querySelectorAll('[data-term-tip].is-open').forEach((tip) => {
    if (except && tip === except) return;
    tip.classList.remove('is-open');
    tip.setAttribute('aria-expanded', 'false');
  });
}

document.addEventListener('click', (event) => {
  const term = event.target.closest('[data-term-tip]');
  if (term) {
    event.preventDefault();
    const willOpen = !term.classList.contains('is-open');
    closeTermTips(term);
    term.classList.toggle('is-open', willOpen);
    term.setAttribute('aria-expanded', String(willOpen));
    return;
  }
  closeTermTips();

  const partButton = event.target.closest('[data-part-select]');
  if (partButton) {
    const part = partButton.dataset.partSelect;
    const selectorHost = partButton.closest('#header-part-switch, #menu-part-switch, .quiz-scope');
    if (part === currentPart && hasPartPreference()) {
      closeMobileMenu({ restoreFocus: true });
      return;
    }
    setPart(part);
    if (selectorHost?.id === 'menu-part-switch') menuTrigger.focus();
    else if (selectorHost) {
      const selector = selectorHost.id ? '#header-part-switch' : '.quiz-scope';
      document.querySelector(`${selector} [aria-pressed="true"]`)?.focus();
    }
    return;
  }

  const pageIndexFab = event.target.closest('[data-page-index-fab]');
  if (pageIndexFab) { openPageIndexSheet(); return; }
  if (event.target.closest('[data-page-index-close]')) { closePageIndexSheet(); document.querySelector('[data-page-index-fab]')?.focus(); return; }
  const indexLink = event.target.closest('[data-page-index-link]');
  if (indexLink && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    selectAnchor(indexLink.dataset.pageIndexLink);
    return;
  }
  if (event.target.closest('[data-page-index-sheet]') && !event.target.closest('.page-index-sheet__inner')) { closePageIndexSheet(); return; }

  const entity = event.target.closest('[data-entity-type][data-entity-id]');
  if (entity) { event.preventDefault(); openEntity(entity.dataset.entityType, entity.dataset.entityId); return; }
  const route = event.target.closest('[data-goto-route]');
  if (route) { closeMobileMenu(); closePageIndexSheet(); navigate(route.dataset.gotoRoute, null, { part: currentPart }); return; }
  if (event.target.closest('[data-open-search]')) { closeMobileMenu(); closePageIndexSheet(); search.open(); return; }
  if (event.target.closest('[data-close-search]')) { searchDialog.close(); return; }
  if (event.target.closest('[data-back-top]')) { window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' }); return; }
  if (event.target.closest('.menu-trigger')) {
    if (mainNav.classList.contains('is-open')) closeMobileMenu({ restoreFocus: true });
    else openMobileMenu();
    return;
  }
  if (event.target.closest('.main-nav a')) { closeMobileMenu(); return; }
  if (mainNav.classList.contains('is-open') && !event.target.closest('.main-nav')) closeMobileMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (document.querySelector('[data-term-tip].is-open')) { closeTermTips(); return; }
    const sheet = document.querySelector('[data-page-index-sheet]');
    if (sheet && !sheet.hidden) { event.preventDefault(); closePageIndexSheet(); document.querySelector('[data-page-index-fab]')?.focus(); return; }
    if (mainNav.classList.contains('is-open')) { event.preventDefault(); closeMobileMenu({ restoreFocus: true }); return; }
  }
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); closeMobileMenu(); closePageIndexSheet(); if (!searchDialog.open) search.open(); }
  if (event.key === '/' && !event.target.closest('input, textarea, select') && !entityDialog.open) { event.preventDefault(); closeMobileMenu(); closePageIndexSheet(); search.open(); }
});
searchDialog.addEventListener('click', (event) => { if (event.target === searchDialog) searchDialog.close(); });
window.addEventListener('hashchange', handleRoute);
window.addEventListener('scroll', () => {
  document.querySelector('.site-header').classList.toggle('is-scrolled', window.scrollY > 24);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  document.querySelector('.site-header__progress span').style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
}, { passive: true });
reducedMotion.addEventListener('change', setupAnimations);
desktopNavigation.addEventListener('change', (event) => { if (event.matches) closeMobileMenu(); });
if (!window.location.hash) window.history.replaceState(null, '', routeHash('inicio', null, { part: currentPart }));
handleRoute();
