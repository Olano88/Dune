import { concepts, filterByPart } from '../data/index.js';
import { entityButton, icon, sectionHeading, sourceBadge, renderSpoilerNotice, pageSummary, pageIndex, nextStep, routeGuide, term } from '../utils/dom.js';
import { createConceptMap } from '../visualizations/concept-map.js';

const waterSteps = [
  { title: 'Cuerpo', icon: '01', text: 'El cuerpo pierde humedad. En Arrakis, desperdiciarla es peligroso.' },
  { title: 'Traje destilador', icon: '02', text: 'Recupera y filtra la humedad para sobrevivir en el desierto.' },
  { title: 'Comunidad', icon: '03', text: 'El agua se convierte en regla social y responsabilidad colectiva.' },
  { title: 'Futuro ecológico', icon: '04', text: 'Los Fremen sueñan con transformar Arrakis a largo plazo.' },
];

export function renderConcepts(container, { onSelect, part = 'all', showPartPrompt = false }) {
  const visible = filterByPart(concepts, part);
  const featured = visible.filter((concept) => concept.featured);
  const glossary = visible.filter((concept) => !concept.featured);
  container.innerHTML = `<div class="page-shell page-top">
    <div class="page-intro page-intro--wide"><p class="eyebrow">Archivo 05 · Claves del universo</p><h1>Las ideas que<br><em>hacen funcionar la historia.</em></h1><p>Lee esto cuando un término te frene. Cada ficha te dice qué es, por qué importa y dónde aparece.</p><div class="intro-meta">${sourceBadge('film')}${sourceBadge('interpretation')}<span>${featured.length} claves</span><span>${glossary.length} términos</span></div>${renderSpoilerNotice(part, { showPartPrompt })}</div>
    ${routeGuide('conceptos')}
    ${pageSummary('Cómo usar esta sección:', [
      'Si vienes por una duda concreta, usa la búsqueda o el glosario.',
      'Si quieres entender el fondo, lee las 8 claves en orden.',
      'Las etiquetas distinguen hecho de película, contexto e interpretación.'
    ])}
    ${pageIndex([['#conceptos-claves','Claves'],['#conceptos-agua','Agua'],['#conceptos-glosario','Glosario']])}

    <section class="section-space concept-library" id="conceptos-claves">
      ${sectionHeading('05.1', 'Claves esenciales', 'Lo mínimo para entender Dune', 'Abre una ficha solo cuando necesites profundizar.')}
      <div class="concept-grid">${featured.map((concept, index) => `<article class="concept-card concept-card--${concept.id}" data-reveal><button data-entity-type="concept" data-entity-id="${concept.id}"><span class="concept-card__number">${String(index + 1).padStart(2, '0')}</span><span class="concept-card__icon" aria-hidden="true">${concept.icon}</span><span class="concept-card__status">${concept.status === 'interpretation' ? 'HECHO + LECTURA' : 'CLAVE'}</span><h3>${concept.title}</h3><p class="concept-card__subtitle">${concept.subtitle}</p><p>${concept.summary}</p><span class="concept-card__open">Abrir ficha ${icon('arrow')}</span></button></article>`).join('')}</div>
    </section>

    <section class="water-section section-space" id="conceptos-agua">
      ${sectionHeading('05.2', 'El agua', 'Por qué el desierto manda', 'Una idea simple: en Arrakis el agua define la vida, la cultura y la política.')}
      <div class="water-system" data-reveal><div class="water-system__steps" role="tablist" aria-label="Niveles del agua">${waterSteps.map((step, index) => `<button class="${index === 0 ? 'is-active' : ''}" data-water-step="${index}" role="tab" aria-selected="${index === 0}"><span>${step.icon}</span><strong>${step.title}</strong></button>${index < waterSteps.length - 1 ? '<i aria-hidden="true">→</i>' : ''}`).join('')}</div><div class="water-system__detail" role="tabpanel" aria-live="polite"></div><div class="water-system__links">${entityButton('concept', 'stillsuits', 'Traje destilador')}${entityButton('concept', 'water', 'Agua y supervivencia')}${entityButton('concept', 'water-of-life', 'Agua de la Vida')}</div></div>
    </section>

    <section class="glossary-section section-space" id="conceptos-glosario">
      ${sectionHeading('05.3', 'Glosario rápido', 'Términos útiles', 'Despliega solo lo que necesites.')}
      <div class="glossary">${glossary.map((concept) => `<details class="glossary-item" data-reveal><summary><span class="glossary-item__icon" aria-hidden="true">${concept.icon}</span><span><strong>${concept.title}</strong><small>${concept.subtitle}</small></span>${icon('plus')}</summary><div class="glossary-item__content"><p>${concept.summary}</p><p>${concept.explanation[0]}</p><p><strong>Importancia:</strong> ${concept.importance}</p>${entityButton('concept', concept.id, 'Abrir ficha completa')}</div></details>`).join('')}</div>
    </section>
    ${nextStep('Siguiente paso', 'Mira cómo afecta a Paul', 'Con los conceptos claros, el recorrido de Paul se entiende mucho mejor.', `<button class="button button--primary" data-goto-route="paul">Ir a Paul ${icon('arrow')}</button>`, `<button class="button button--ghost" data-goto-route="cronologia">Volver a Cronología</button>`)}
  </div>`;
  const detail = container.querySelector('.water-system__detail');
  function selectWater(index) {
    const step = waterSteps[index];
    container.querySelectorAll('[data-water-step]').forEach((button) => { const active = Number(button.dataset.waterStep) === index; button.classList.toggle('is-active', active); button.setAttribute('aria-selected', String(active)); });
    detail.innerHTML = `<span>${step.icon}</span><div><h4>${step.title}</h4><p>${step.text}</p></div>`;
  }
  const handler = (event) => {
    const indexLink = event.target.closest('[data-page-index-link]');
    if (indexLink) { event.preventDefault(); container.querySelector(indexLink.getAttribute('href'))?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); return; }
    const button = event.target.closest('[data-water-step]');
    if (button) selectWater(Number(button.dataset.waterStep));
  };
  container.addEventListener('click', handler); selectWater(0);
  return () => { container.removeEventListener('click', handler); };
}
