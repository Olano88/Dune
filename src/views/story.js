import { chapters, concepts, filterByPart } from '../data/index.js';
import { entityButton, icon, sectionHeading, sourceBadge, partBadge, renderSpoilerNotice, pageSummary, pageIndex, nextStep, routeGuide, revelationTag, term } from '../utils/dom.js';

export function renderStory(container, { part = 'all', showPartPrompt = false } = {}) {
  const visibleChapters = filterByPart(chapters, part);
  const partLabelText = part === 'part2' ? 'Parte Dos (2024)' : part === 'part1' ? 'Parte Uno (2021)' : 'Parte Uno y Parte Dos';
  container.innerHTML = `<div class="page-shell page-top">
    <div class="page-intro page-intro--wide"><p class="eyebrow">Archivo 04 · Recorrido narrativo</p><h1>La historia,<br><em>paso a paso.</em></h1><p>Lee la película como una secuencia clara de causas y decisiones. Cada capítulo resume lo esencial y te deja abrir el detalle solo cuando lo necesitas.</p><div class="intro-meta">${sourceBadge('film')}<span>${visibleChapters.length} capítulos</span><span>${partLabelText}</span></div>${renderSpoilerNotice(part)}</div>
    ${pageSummary('Si te pierdes, quédate con esta idea:', [
      'Parte Uno: una traición destruye a los Atreides y empuja a Paul al desierto.',
      'Parte Dos: Paul se une a los Fremen, gana poder y paga un precio por usar la profecía.',
      'Usa las fichas para entender nombres o conceptos sin salir del hilo principal.'
    ])}
    ${pageIndex(visibleChapters.map((chapter) => [`#chapter-${chapter.id}`, `${chapter.number} · ${chapter.title}`]))}
    <div class="story-progress" aria-hidden="true"><span id="story-progress-bar"></span></div>
    <div class="story-layout">
      <aside class="chapter-nav" aria-label="Índice de capítulos"><p>Recorrido</p><nav>${visibleChapters.map((chapter, index) => `<button class="${index === 0 ? 'is-active' : ''}" data-chapter-target="${chapter.id}" aria-label="Ir al capítulo ${chapter.number}: ${chapter.title}"><span>${chapter.number}</span><strong>${chapter.title}</strong></button>`).join('')}</nav><div class="chapter-nav__progress"><span id="chapter-current">${visibleChapters[0]?.number || '01'}</span><span>/ ${String(visibleChapters.length).padStart(2, '0')}</span></div></aside>
      <div class="chapters">
        ${visibleChapters.map((chapter, index) => `<article class="chapter" id="chapter-${chapter.id}" data-chapter="${chapter.id}">
          <div class="chapter__visual"><img src="${chapter.image}" alt="" loading="lazy" /><span class="chapter__visual-number" aria-hidden="true">${chapter.number}</span><span class="chapter__visual-caption">CAPÍTULO ${String(index + 1).padStart(2, '0')} / ${chapter.subtitle}</span></div>
          <header class="chapter__header"><p class="eyebrow">Capítulo ${chapter.number} ${partBadge(chapter.part)} ${revelationTag(chapter.part)}</p><h2>${chapter.title}</h2><p class="chapter__intro">${chapter.intro}</p></header>
          <div class="chapter__body">${chapter.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join('')}</div>
          <details class="chapter-details"><summary>Ver flujo causal y conexiones</summary>
            <div class="chapter-flow"><div class="chapter-flow__title">${icon('network')}<span>Secuencia de causa y efecto</span></div><div class="chapter-flow__nodes">${chapter.flow.map((step, stepIndex) => `<button class="chapter-flow__node" data-entity-type="event" data-entity-id="${step.event}"><span>${String(stepIndex + 1).padStart(2, '0')}</span><strong>${step.title}</strong><small>${step.text}</small></button>${stepIndex < chapter.flow.length - 1 ? '<i aria-hidden="true">→</i>' : ''}`).join('')}</div></div>
            <footer class="chapter__footer"><div><span>Acontecimientos</span>${chapter.events.map((id) => entityButton('event', id, id.replaceAll('-', ' '))).join('')}</div><div><span>Conceptos</span>${chapter.concepts.map((id) => entityButton('concept', id, concepts.find((concept) => concept.id === id)?.title || id)).join('')}</div></footer>
          </details>
          ${index < visibleChapters.length - 1 ? `<button class="chapter-next" data-chapter-target="${visibleChapters[index + 1].id}"><span>Siguiente capítulo</span><strong>${visibleChapters[index + 1].number} · ${visibleChapters[index + 1].title}</strong>${icon('arrow')}</button>` : `<div class="story-end"><span>FIN DEL RECORRIDO SELECCIONADO</span><h3>La historia sigue conectada.</h3><p>Usa la cronología para ver qué provocó qué, o abre la ficha de Paul para entender su transformación.</p><button class="button button--primary" data-goto-route="paul">Analizar la transformación de Paul ${icon('arrow')}</button></div>`}
        </article>`).join('')}
      </div>
    </div>
    ${nextStep('Después de la historia', 'Pon orden a las causas', 'Si la historia te quedó clara, el siguiente paso es ver el mapa de fuerzas y la cronología causal.', `<button class="button button--primary" data-goto-route="cronologia">Ir a Cronología ${icon('arrow')}</button>`, `<button class="button button--ghost" data-goto-route="universo">Ver Universo</button>`)}
  </div>`;

  const navButtons = [...container.querySelectorAll('.chapter-nav [data-chapter-target]')];
  function scrollToChapter(id) {
    container.querySelector(`#chapter-${id}`)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }
  const clickHandler = (event) => {
    const indexLink = event.target.closest('[data-page-index-link]');
    if (indexLink) { event.preventDefault(); container.querySelector(indexLink.getAttribute('href'))?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); return; }
    const button = event.target.closest('[data-chapter-target]');
    if (button) scrollToChapter(button.dataset.chapterTarget);
  };
  container.addEventListener('click', clickHandler);
  const observer = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    const id = visible.target.dataset.chapter;
    const index = visibleChapters.findIndex((chapter) => chapter.id === id);
    navButtons.forEach((button) => { const active = button.dataset.chapterTarget === id; button.classList.toggle('is-active', active); if (active) button.setAttribute('aria-current', 'step'); else button.removeAttribute('aria-current'); });
    const current = container.querySelector('#chapter-current');
    if (current) current.textContent = visibleChapters[index]?.number || String(index + 1).padStart(2, '0');
    const bar = container.querySelector('#story-progress-bar');
    if (bar && visibleChapters.length) bar.style.transform = `scaleX(${(index + 1) / visibleChapters.length})`;
  }, { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.1, 0.3] });
  container.querySelectorAll('[data-chapter]').forEach((chapter) => observer.observe(chapter));
  return () => { observer.disconnect(); container.removeEventListener('click', clickHandler); };
}
