import { characters, events, locationMap, stages, filterByPart } from '../data/index.js';
import { icon, sectionHeading, sourceBadge, renderSpoilerNotice, pageSummary, pageIndex, nextStep, partBadge, routeGuide, revelationTag, term } from '../utils/dom.js';
import { createCauseGraph } from '../visualizations/cause-graph.js';

export function renderTimeline(container, { onSelect, part = 'all', showPartPrompt = false }) {
  const visibleEvents = filterByPart(events, part);
  const visibleStages = filterByPart(stages, part);
  container.innerHTML = `<div class="page-shell page-top">
    <div class="page-intro page-intro--wide"><p class="eyebrow">Archivo 03 · Causa y consecuencia</p><h1>No es solo el orden.<br><em>Es lo que provoca cada cosa.</em></h1><p>Primero mira el orden. Después abre el mapa causal para entender por qué ocurrió.</p><div class="intro-meta">${sourceBadge('film')}<span>${visibleEvents.length} hitos</span><span>${visibleStages.length} etapas</span></div>${renderSpoilerNotice(part, { showPartPrompt })}</div>
    ${routeGuide('cronologia')}
    ${pageSummary('Cómo leer esta página:', [
      'La línea de tiempo responde a “¿qué pasó y en qué orden?”.',
      'El grafo responde a “¿qué lo causó y qué provocó después?”.',
      'Filtra por parte o etapa si hay demasiada información.'
    ])}
    ${pageIndex([['#timeline-order','Orden de la historia'],['#timeline-cause','Mapa de causas'],['#timeline-chain','Cadena clave']])}

    <section class="timeline-section section-space" id="timeline-order">
      ${sectionHeading('03.1', 'Cronología', 'Orden de la historia', 'Toca un hito para abrir su ficha. Si eliges “Ambas”, verás la Parte Uno y la Parte Dos en secuencia.')}
      <div class="timeline-toolbar" data-reveal><div class="timeline-stages" role="group" aria-label="Filtrar por etapa"><button class="is-active" data-stage="all" aria-pressed="true">Todo <span>${visibleEvents.length}</span></button>${visibleStages.map((stage) => `<button data-stage="${stage.id}" aria-pressed="false">${stage.short} <span>${visibleEvents.filter((event) => event.stage === stage.id).length}</span></button>`).join('')}</div><span class="timeline-scroll-hint">${icon('left')} Desliza ${icon('right')}</span></div>
      <div class="timeline-scroll" data-reveal tabindex="0" aria-label="Cronología horizontal">
        <div class="timeline-track">
          ${visibleEvents.map((event) => {
            const stage = stages.find((item) => item.id === event.stage);
            const participants = event.participants.slice(0, 3).map((id) => characters.find((character) => character.id === id)).filter(Boolean);
            return `<article class="timeline-event ${event.order % 2 === 0 ? 'timeline-event--lower' : ''}" data-stage-item="${event.stage}">
              <button class="timeline-event__button" data-entity-type="event" data-entity-id="${event.id}" aria-label="Hito ${event.order}: ${event.title}">
                <span class="timeline-event__meta"><span>${String(event.order).padStart(2, '0')}</span><span>${partBadge(event.part)} ${revelationTag(event.part)} ${stage?.short || ''}</span></span>
                <span class="timeline-event__dot" aria-hidden="true"></span><span class="timeline-event__kicker">${event.kicker}</span><strong>${event.title}</strong><span class="timeline-event__summary">${event.summary}</span>
                <span class="timeline-event__footer"><span class="timeline-event__avatars">${participants.map((character) => `<i title="${character.name}">${character.initials}</i>`).join('')}</span><span>${locationMap.get(event.location)?.name || ''}</span>${icon('arrow')}</span>
              </button>
            </article>`;
          }).join('')}
        </div>
      </div>
      <div class="timeline-progress" aria-hidden="true"><span></span></div>
      <div class="timeline-note"><span>Nota</span><p>“Cerca en el tiempo” no siempre significa “causa”. Las causas reales están dibujadas en el grafo de abajo.</p></div>
    </section>

    <section class="cause-section section-space" id="timeline-cause">
      ${sectionHeading('03.2', 'Mapa causal', 'Qué provocó qué', 'Selecciona un acontecimiento para ver sus antecedentes y consecuencias. Los nodos apagados no forman parte de esa cadena.')}
      <div class="cause-legend"><span><i class="cause-dot cause-dot--selected"></i>Seleccionado</span><span><i class="cause-dot cause-dot--cause"></i>Antecedentes</span><span><i class="cause-dot cause-dot--effect"></i>Consecuencias</span></div>
      <div id="cause-graph" class="cause-graph" data-reveal></div>
    </section>

    <section class="consequence-example section-space" id="timeline-chain">
      ${sectionHeading('03.3', 'Una cadena clave', 'Cómo se juntan varias causas', 'La caída Atreides no tiene una sola causa: política, militar, personal y económica convergen.')}
      <div class="convergence" data-reveal>
        <div class="convergence__causes">
          <button data-entity-type="event" data-entity-id="imperial-decree"><span>Política</span><strong>El traslado</strong><small>Aísla a los Atreides.</small></button>
          <button data-entity-type="event" data-entity-id="harkonnen-bargain"><span>Militar</span><strong>La alianza secreta</strong><small>Suma Sardaukar y Harkonnen.</small></button>
          <button data-entity-type="character" data-entity-id="yueh"><span>Personal</span><strong>La coacción de Yueh</strong><small>Rompe la defensa interna.</small></button>
          <button data-entity-type="concept" data-entity-id="spice"><span>Económica</span><strong>La especia</strong><small>Hace que Arrakis valga la guerra.</small></button>
        </div>
        <div class="convergence__arrow" aria-hidden="true"><span></span>CONVERGEN<span></span></div>
        <button class="convergence__result" data-entity-type="event" data-entity-id="atreides-fall"><span>Hito 11</span><strong>La caída de la Casa Atreides</strong><small>Ninguna causa sola lo explica.</small>${icon('arrow')}</button>
      </div>
    </section>
    ${nextStep('Siguiente paso', 'Entiende los conceptos clave', `Si ya viste qué pasó, conviene entender ideas como especia, ${term('Bene Gesserit','Orden con entrenamiento mental y político que influye en la fe y el poder.')} o ${term('Agua de la Vida','Sustancia ritual letal que, al transmutarla, da memoria o visión.')}.`, `<button class="button button--primary" data-goto-route="conceptos">Ir a Conceptos ${icon('arrow')}</button>`, `<button class="button button--ghost" data-goto-route="paul">Ver a Paul</button>`)}  </div>`;

  const graph = createCauseGraph(container.querySelector('#cause-graph'), { part });
  const scroll = container.querySelector('.timeline-scroll');
  const stageButtons = [...container.querySelectorAll('[data-stage]')];
  const clickHandler = (event) => {
    const indexLink = event.target.closest('[data-page-index-link]');
    if (indexLink) { event.preventDefault(); container.querySelector(indexLink.getAttribute('href'))?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); return; }
    const button = event.target.closest('[data-stage]');
    if (!button) return;
    const stage = button.dataset.stage;
    stageButtons.forEach((item) => { const active = item === button; item.classList.toggle('is-active', active); item.setAttribute('aria-pressed', String(active)); });
    container.querySelectorAll('[data-stage-item]').forEach((item) => { item.hidden = stage !== 'all' && item.dataset.stageItem !== stage; });
    scroll.scrollTo({ left: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  const scrollHandler = () => {
    const max = scroll.scrollWidth - scroll.clientWidth;
    const progress = max > 0 ? scroll.scrollLeft / max : 1;
    container.querySelector('.timeline-progress span').style.transform = `scaleX(${Math.max(0.03, progress)})`;
  };
  const keyHandler = (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key) || event.target.closest('select, input')) return;
    const focused = event.target.closest('.timeline-event__button');
    if (!focused) return;
    event.preventDefault();
    const buttons = [...container.querySelectorAll('.timeline-event:not([hidden]) .timeline-event__button')];
    const index = buttons.indexOf(focused);
    buttons[Math.max(0, Math.min(buttons.length - 1, index + (event.key === 'ArrowRight' ? 1 : -1)))]?.focus();
  };
  container.addEventListener('click', clickHandler);
  scroll.addEventListener('scroll', scrollHandler, { passive: true });
  container.addEventListener('keydown', keyHandler);
  scrollHandler();
  return () => { graph.destroy(); container.removeEventListener('click', clickHandler); scroll.removeEventListener('scroll', scrollHandler); container.removeEventListener('keydown', keyHandler); };
}
