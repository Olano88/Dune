import { paulJourney, visionCases, filterByPart } from '../data/index.js';
import { entityButton, icon, sectionHeading, sourceBadge, renderSpoilerNotice, pageSummary, pageIndex, nextStep, partBadge, routeGuide, revelationTag, term } from '../utils/dom.js';

export function renderPaul(container, { part = 'all', showPartPrompt = false }) {
  const stages = filterByPart(paulJourney, part);
  const visions = filterByPart(visionCases, part);
  const identity = part === 'part1' ? [
    ['Hogar', 'Caladan', 'El desierto de Arrakis'],
    ['Identidad', 'Heredero Atreides', 'Superviviente de su casa'],
    ['Relación con los Fremen', 'Busca una alianza', 'Se une al grupo de Stilgar'],
    ['Poder', 'Entrenamiento', 'Visiones más intensas'],
    ['Riesgo', 'Perder su casa', 'Cumplir el futuro que teme'],
  ] : [
    ['Hogar', part === 'part2' ? 'El desierto de Arrakis' : 'Caladan', 'Arrakeen'],
    ['Identidad', part === 'part2' ? 'Superviviente Atreides' : 'Heredero Atreides', 'Muad’Dib y aspirante al trono'],
    ['Relación con los Fremen', 'Aliado potencial', 'Miembro y líder'],
    ['Poder', 'Entrenamiento y visiones', 'Autoridad religiosa y militar'],
    ['Riesgo', 'Perder a los suyos', 'Desatar una guerra en su nombre'],
  ];
  container.innerHTML = `<div class="paul-page">
    <section class="paul-hero"><div class="paul-hero__image" role="img" aria-label="Paul Atreides frente al desierto"></div><div class="paul-hero__content page-shell"><p class="eyebrow">Archivo 06 · Paul Atreides</p><h1>No quiere el futuro<br><em>que ve venir.</em></h1><p>${part === 'part1' ? 'Paul pierde su hogar y tiene que aprender a sobrevivir en Arrakis mientras intenta entender sus visiones.' : 'Paul pasa de heredero a líder mesiánico. La pregunta no es solo qué puede hacer, sino qué precio paga al hacerlo.'}</p><div class="intro-meta">${sourceBadge('film')}${sourceBadge('interpretation')}<span>${stages.length} etapas</span></div>${renderSpoilerNotice(part, { showPartPrompt })}<button class="button button--primary" data-scroll-paul="journey">Ver su recorrido ${icon('arrow')}</button></div><span class="paul-hero__caption">REPRESENTACIÓN ARTÍSTICA ORIGINAL</span></section>

    <div class="page-shell">
      ${routeGuide('paul')}
      ${pageSummary('Cómo leer a Paul:', [
        'Sigue las etapas en orden: cada una muestra una pérdida y una decisión.',
        'Las visiones no son un mapa perfecto: a veces fallan o se interpretan mal.',
        part === 'part1' ? 'Sigue cómo la caída de los Atreides cambia sus decisiones.' : 'Parte Dos muestra cómo pasa de superviviente a líder político y religioso.'
      ])}
      ${pageIndex([['#paul-journey-section','Recorrido'],['#paul-visions','Visiones'],['#paul-identity','Antes y después'],['#paul-paradox','La paradoja']])}

      <section class="paul-journey section-space" id="paul-journey-section">
        ${sectionHeading('06.1', 'Recorrido', 'Paso a paso', 'Selecciona una etapa para ver qué quiere Paul y qué lo empuja.')}
        <div class="journey-selector" role="tablist" aria-label="Etapas de Paul" data-reveal>${stages.map((stage, index) => `<button class="${index === 0 ? 'is-active' : ''}" data-paul-stage="${index}" role="tab" aria-selected="${index === 0}" aria-controls="journey-detail"><span>${stage.number}</span><strong>${stage.title}</strong><small>${stage.place}</small></button>${index < stages.length - 1 ? '<i aria-hidden="true"></i>' : ''}`).join('')}</div>
        <div class="journey-detail" id="journey-detail" role="tabpanel" aria-live="polite" data-reveal></div>
        <div class="journey-navigation"><button class="button button--ghost" data-journey-prev>${icon('left')} Anterior</button><span id="journey-count">01 / ${String(stages.length).padStart(2,'0')}</span><button class="button button--ghost" data-journey-next>Siguiente ${icon('right')}</button></div>
      </section>

      <section class="vision-cases section-space" id="paul-visions">
        ${sectionHeading('06.2', 'Visiones', 'Lo que ve vs. lo que pasa', 'Esto ayuda a entender por qué Paul duda y por qué aun así toma decisiones enormes.')}
        <div class="vision-filters" role="group" aria-label="Filtrar visiones"><button class="is-active" data-vision-filter="all" aria-pressed="true">Todas</button><button data-vision-filter="confirmed" aria-pressed="false">Confirmadas</button><button data-vision-filter="contradicted" aria-pressed="false">Contradichas</button><button data-vision-filter="possible" aria-pressed="false">Posibles</button></div>
        <div class="vision-case-grid">${visions.map((vision) => `<article class="vision-case vision-case--${vision.tone}" data-vision-tone="${vision.tone}" data-reveal><header><span class="vision-case__status"><i></i>${vision.result}</span><h3>${vision.subject}</h3></header><div class="vision-case__comparison"><div><span>Lo que ve</span><p>${vision.seen}</p></div><div><span>Lo que ocurre</span><p>${vision.outcome}</p></div></div><p class="vision-case__explanation">${vision.explanation}</p></article>`).join('')}</div>
      </section>

      <section class="identity-section section-space" id="paul-identity">
        ${sectionHeading('06.3', 'Antes y después', 'Cambios visibles', 'Un resumen rápido para no perderse en los detalles.')}
      <div class="identity-table" data-reveal><div class="identity-table__head"><span></span><strong>Al inicio</strong><strong>Al final</strong></div>${identity.map(([label, before, after]) => `<div class="identity-table__row"><span>${label}</span><p>${before}</p><p>${after}</p></div>`).join('')}</div>
      </section>

      <section class="destiny-section section-space" id="paul-paradox">
        ${sectionHeading('06.4', 'La paradoja', 'Elegir dentro de una trampa', 'Paul intenta evitar un futuro, pero cada decisión lo acerca a otro tipo de poder.')}
        <div class="destiny-diagram" data-reveal>
          <div class="destiny-lane destiny-lane--desire"><span class="eyebrow">Lo que quiere</span><div><strong>Proteger a los suyos</strong><small>Familia, Fremen y Chani.</small></div><div><strong>No ser un mesías falso</strong><small>Desconfía de la profecía.</small></div><div><strong>Evitar la guerra santa</strong><small>La ha visto en visiones.</small></div></div>
          <div class="destiny-core"><span>PAUL</span><i></i><small>DECISIÓN<br>O DESTINO</small></div>
          <div class="destiny-lane destiny-lane--pressure"><span class="eyebrow">Lo que lo empuja</span><div><strong>La traición imperial</strong><small>Lo deja sin hogar.</small></div><div><strong>La fe Fremen</strong><small>Convierte sus actos en señales.</small></div><div><strong>La especia</strong><small>Amplifica su visión y su valor político.</small></div></div>
        </div>
      </section>

      ${nextStep('Siguiente paso', 'Vuelve a la historia o consulta un concepto', 'Si algo no encaja, abre Conceptos o revisa la cronología para ver la causa exacta.', `<button class="button button--primary" data-goto-route="conceptos">Ir a Conceptos ${icon('arrow')}</button>`, `<button class="button button--ghost" data-goto-route="cronologia">Ver Cronología</button>`)}
    </div>
  </div>`;

  let activeStage = 0;
  const detail = container.querySelector('#journey-detail');
  const stageButtons = [...container.querySelectorAll('[data-paul-stage]')];
  function selectStage(index, focus = false) {
    activeStage = Math.max(0, Math.min(stages.length - 1, index));
    const stage = stages[activeStage];
    if (!stage) return;
    stageButtons.forEach((button, buttonIndex) => { const active = buttonIndex === activeStage; button.classList.toggle('is-active', active); button.setAttribute('aria-selected', String(active)); button.tabIndex = active ? 0 : -1; });
    const selector = container.querySelector('.journey-selector');
    const selectedButton = stageButtons[activeStage];
    if (selectedButton) {
      const selectorBox = selector.getBoundingClientRect();
      const buttonBox = selectedButton.getBoundingClientRect();
      const left = selector.scrollLeft + buttonBox.left - selectorBox.left - (selector.clientWidth - selectedButton.offsetWidth) / 2;
      selector.scrollTo({ left: Math.max(0, left), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
    detail.innerHTML = `<div class="journey-detail__header"><span class="journey-detail__number">${stage.number}</span><div><p class="eyebrow">${stage.place} ${partBadge(stage.part)} ${revelationTag(stage.part)}</p><h3>${stage.title}</h3></div>${entityButton('event', stage.event, 'Abrir acontecimiento')}</div>
      <div class="journey-state"><div><span>Estado</span><p>${stage.state}</p></div><div><span>Capacidades</span><p>${stage.abilities}</p></div><div><span>Visiones</span><p>${stage.vision}</p></div></div>
      <div class="journey-tension"><div class="journey-tension__lane journey-tension__lane--desire"><span>QUIERE</span><p>${stage.desire}</p></div><div class="journey-tension__axis" aria-hidden="true"><i></i><span>↔</span><i></i></div><div class="journey-tension__lane journey-tension__lane--pressure"><span>LO EMPUJA</span><p>${stage.pressure}</p></div></div>
      <div class="journey-change"><span>Qué cambia</span><p>${stage.change}</p></div>`;
    container.querySelector('#journey-count').textContent = `${stage.number} / ${String(stages.length).padStart(2,'0')}`;
    container.querySelector('[data-journey-prev]').disabled = activeStage === 0;
    container.querySelector('[data-journey-next]').disabled = activeStage === stages.length - 1;
    if (focus) stageButtons[activeStage]?.focus();
  }
  const clickHandler = (event) => {
    const stage = event.target.closest('[data-paul-stage]');
    if (stage) selectStage(Number(stage.dataset.paulStage));
    if (event.target.closest('[data-journey-prev]')) selectStage(activeStage - 1);
    if (event.target.closest('[data-journey-next]')) selectStage(activeStage + 1);
    const filter = event.target.closest('[data-vision-filter]');
    if (filter) {
      const value = filter.dataset.visionFilter;
      container.querySelectorAll('[data-vision-filter]').forEach((button) => { const active = button === filter; button.classList.toggle('is-active', active); button.setAttribute('aria-pressed', String(active)); });
      container.querySelectorAll('[data-vision-tone]').forEach((card) => { card.hidden = value !== 'all' && card.dataset.visionTone !== value; });
    }
    const scroll = event.target.closest('[data-scroll-paul]');
    if (scroll) container.querySelector('#paul-journey-section').scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  const keyHandler = (event) => {
    if (!event.target.closest('[data-paul-stage]') || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'Home') selectStage(0, true);
    else if (event.key === 'End') selectStage(stages.length - 1, true);
    else selectStage(activeStage + (event.key === 'ArrowRight' ? 1 : -1), true);
  };
  container.addEventListener('click', clickHandler); container.addEventListener('keydown', keyHandler); selectStage(0);
  return () => { container.removeEventListener('click', clickHandler); container.removeEventListener('keydown', keyHandler); };
}
