import { sourceTypes, partOptions, films } from '../data/index.js';

export function escapeHTML(value = '') {
  return String(value).replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[character]);
}

export function icon(name, className = '') {
  const paths = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    arrow: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    network: '<circle cx="12" cy="5" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path d="m11 7-5 9m7-9 5 9M7 18h10"/>',
    timeline: '<path d="M3 12h18M7 8v8m5-11v14m5-11v8"/>',
    book: '<path d="M4 5c4-1 6 0 8 2v13c-2-2-4-3-8-2Zm16 0c-4-1-6 0-8 2v13c2-2 4-3 8-2Z"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15 9-2 4-4 2 2-4Z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    reset: '<path d="M4 4v6h6M5 15a8 8 0 1 0 1-9l-2 4"/>',
    filter: '<path d="M4 5h16l-6 7v6l-4 2v-8Z"/>',
    external: '<path d="M14 4h6v6m0-6-9 9M18 13v7H4V6h7"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  };
  return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.arrow}</svg>`;
}

export function sourceBadge(status = 'film') {
  const source = sourceTypes[status] || sourceTypes.film;
  return `<span class="source-badge source-badge--${status}" title="${source.description}"><span aria-hidden="true"></span>${source.label}</span>`;
}

export function partBadge(part = 'part1') {
  if (part === 'all' || part === 'both') return '<span class="part-badge part-badge--both">Parte Uno y Dos</span>';
  const film = films[part] || films.part1;
  const tone = part === 'part2' ? 'part2' : 'part1';
  return `<span class="part-badge part-badge--${tone}" title="${film.title}">${film.label} · ${film.year}</span>`;
}

export function entityButton(type, id, label, className = '') {
  return `<button type="button" class="entity-link ${className}" data-entity-type="${type}" data-entity-id="${id}">${label}${icon('arrow')}</button>`;
}

export function entityPartBadge(item) {
  return partBadge(item.parts?.length > 1 ? 'both' : item.parts?.[0] || item.part);
}

export function sectionHeading(index, eyebrow, title, text = '') {
  return `<header class="section-heading" data-reveal>
    <div class="section-heading__index" aria-hidden="true">${index}</div>
    <div><p class="eyebrow">${eyebrow}</p><h2>${title}</h2>${text ? `<p class="section-heading__text">${text}</p>` : ''}</div>
  </header>`;
}

export function initialsMark(text) {
  return `<span class="entity-mark" aria-hidden="true">${text}</span>`;
}

export function renderPartSelector(selected = 'all', { compact = false } = {}) {
  return `<div class="part-switch ${compact ? 'part-switch--compact' : ''}" role="group" aria-label="Seleccionar película">
    ${partOptions.map((option) => `<button type="button" class="part-switch__button ${selected === option.id ? 'is-active' : ''}" data-part-select="${option.id}" aria-pressed="${selected === option.id}"><span>${option.label}</span>${!compact ? `<small>${option.hint}</small>` : ''}</button>`).join('')}
  </div>`;
}

export function renderSpoilerNotice(part = 'all', { compact = false, showPartPrompt = false } = {}) {
  const text = part === 'part2'
    ? 'Contiene spoilers completos de Dune: Parte Dos (2024).'
    : part === 'part1'
      ? 'Contiene spoilers completos de Dune (2021).'
      : 'Contiene spoilers completos de Dune (2021) y Dune: Parte Dos (2024).';
  const prompt = showPartPrompt ? `
    <div class="spoiler-notice__prompt" data-part-prompt>
      <p><strong>¿Primera vez?</strong> Puedes empezar solo por Parte Uno y cambiar cuando quieras.</p>
      <div class="spoiler-notice__actions">
        <button type="button" class="button button--ghost button--small" data-part-select="part1" data-part-remember="1">Empezar por Parte Uno</button>
        <button type="button" class="button button--ghost button--small" data-part-select="all" data-part-remember="1">Ver ambas</button>
      </div>
    </div>` : '';
  return `<div class="spoiler-notice ${compact ? 'spoiler-notice--compact' : ''}" data-reveal>${icon('eye')}<div class="spoiler-notice__body"><p><strong>Spoilers visibles.</strong> ${text}</p>${prompt}</div></div>`;
}

export function revelationTag(part = 'part1') {
  if (part !== 'part2') return '';
  return '<span class="revelation-tag" title="Este contenido revela eventos importantes de la Parte Dos">Revelación clave</span>';
}

export function listen(element, event, selector, handler) {
  const wrapped = (e) => {
    const target = e.target.closest(selector);
    if (target && element.contains(target)) handler(e, target);
  };
  element.addEventListener(event, wrapped);
  return () => element.removeEventListener(event, wrapped);
}
export function pageSummary(lead, bullets = []) {
  return `<section class="page-summary" data-reveal>
    <p class="page-summary__lead">${lead}</p>
    <ul class="page-summary__list">${bullets.map((item) => `<li>${item}</li>`).join('')}</ul>
  </section>`;
}

export function pageIndex(items = []) {
  return `<details class="page-index" data-reveal data-page-index>
    <summary><span class="page-index__title">${icon('menu')} En esta página</span><span class="page-index__hint">Ir a una sección</span></summary>
    <nav class="page-index__links" aria-label="Índice de la página">${items.map(([href, label]) => `<a href="${href}" data-page-index-link>${label}</a>`).join('')}</nav>
  </details>
  <button type="button" class="page-index-fab" data-page-index-fab aria-expanded="false" aria-controls="page-index-sheet">${icon('menu')}<span>En esta página</span></button>
  <div class="page-index-sheet" id="page-index-sheet" data-page-index-sheet hidden>
    <div class="page-index-sheet__inner">
      <div class="page-index-sheet__header"><strong>En esta página</strong><button type="button" class="icon-button" data-page-index-close aria-label="Cerrar Índice">${icon('close')}</button></div>
      <nav class="page-index-sheet__links" aria-label="Índice de la página">${items.map(([href, label]) => `<a href="${href}" data-page-index-link>${label}</a>`).join('')}</nav>
    </div>
  </div>`;
}

export function nextStep(label, title, text, primary, secondary = '') {
  return `<section class="next-step" data-reveal>
    <div><p class="next-step__label">Siguiente paso recomendado</p><h3>${title}</h3><p>${text}</p></div>
    <div class="next-step__actions">${primary}${secondary}</div>
  </section>`;
}


export function routeGuide(currentId) {
  const steps = [
    { id: 'historia', label: 'Historia' },
    { id: 'universo', label: 'Universo' },
    { id: 'facciones', label: 'Facciones' },
    { id: 'personajes', label: 'Personajes' },
    { id: 'cronologia', label: 'Cronología' },
    { id: 'conceptos', label: 'Conceptos' },
    { id: 'paul', label: 'Paul' },
  ];
  return `<nav class="route-guide" aria-label="Ruta recomendada" data-reveal>
    <span class="route-guide__label">Ruta recomendada</span>
    <ol class="route-guide__steps">${steps.map((step, index) => {
      const state = step.id === currentId ? 'is-current' : '';
      return `<li class="${state}">${index > 0 ? '<span class="route-guide__sep" aria-hidden="true">→</span>' : ''}<a href="#/${step.id}" data-goto-route="${step.id}" ${step.id === currentId ? 'aria-current="step"' : ''}>${step.label}</a></li>`;
    }).join('')}</ol>
  </nav>`;
}

export function term(text, explanation) {
  const safe = escapeHTML(explanation);
  return `<button type="button" class="term-tip" data-term-tip aria-label="Definición: ${escapeHTML(text)}" aria-expanded="false">${text}<span class="term-tip__bubble" role="tooltip">${safe}</span></button>`;
}
