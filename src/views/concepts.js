import { concepts } from '../data/index.js';
import { entityButton, icon, sectionHeading, sourceBadge } from '../utils/dom.js';
import { createConceptMap } from '../visualizations/concept-map.js';

const waterSteps = [
  { title: 'Cuerpo', icon: '01', text: 'El cuerpo pierde humedad mediante el sudor y la respiración. En Arrakis, permitir que esa humedad se evapore es desperdiciar un recurso vital.' },
  { title: 'Traje destilador', icon: '02', text: 'El traje capta y filtra la humedad. Kynes explica que, bien ajustado, permite sobrevivir durante semanas en el desierto perdiendo muy poca agua.' },
  { title: 'Comunidad', icon: '03', text: 'La disciplina individual se integra en una cultura colectiva: el agua de una persona pertenece también a la continuidad de su comunidad.' },
  { title: 'Futuro ecológico', icon: '04', text: 'La estación de investigación muestra una ambición mayor: acumular conocimiento y recursos para transformar Arrakis a lo largo de generaciones. La película no presenta ese proceso como terminado.' },
];

export function renderConcepts(container, { onSelect }) {
  const featured = concepts.filter((concept) => concept.featured);
  const glossary = concepts.filter((concept) => !concept.featured);
  container.innerHTML = `<div class="page-shell page-top">
    <div class="page-intro page-intro--wide"><p class="eyebrow">Archivo 05 · Claves del universo</p><h1>Comprende las reglas<br><em>antes de juzgar el destino.</em></h1><p>Un atlas de las ideas que hacen funcionar la historia. Cada explicación distingue lo que la película muestra de las conclusiones que podemos interpretar.</p><div class="intro-meta">${sourceBadge('film')}${sourceBadge('interpretation')}<span>${featured.length} conceptos esenciales</span><span>${glossary.length} términos de apoyo</span></div></div>

    <section class="section-space concept-map-section">
      ${sectionHeading('05.1', 'Mapa conceptual', 'Nada existe de forma aislada', 'Filtra por tema y selecciona un nodo para abrir una explicación sencilla, sus conexiones y sus escenas clave.')}
      <div id="concept-map" class="concept-map" data-reveal></div>
    </section>

    <section class="section-space concept-library">
      ${sectionHeading('05.2', 'Ocho ideas fundamentales', 'Del recurso a la profecía', 'No necesitas conocer las novelas. Estas fichas explican lo necesario para comprender la película sin incorporar acontecimientos posteriores.')}
      <div class="concept-grid">${featured.map((concept, index) => `<article class="concept-card concept-card--${concept.id}" data-reveal><button data-entity-type="concept" data-entity-id="${concept.id}"><span class="concept-card__number">${String(index + 1).padStart(2, '0')}</span><span class="concept-card__icon" aria-hidden="true">${concept.icon}</span><span class="concept-card__status">${concept.status === 'interpretation' ? 'HECHOS + LECTURA' : 'CLAVE DE LA PELÍCULA'}</span><h3>${concept.title}</h3><p class="concept-card__subtitle">${concept.subtitle}</p><p>${concept.summary}</p><span class="concept-card__importance"><strong>Por qué importa</strong>${concept.importance}</span><span class="concept-card__open">Abrir explicación y conexiones ${icon('arrow')}</span></button></article>`).join('')}</div>
    </section>

    <section class="water-section section-space">
      ${sectionHeading('05.3', 'Diagrama del agua', 'Del cuerpo al futuro de un planeta', 'La ecología de Arrakis se comprende en dos escalas: sobrevivir hoy y transformar el entorno durante generaciones. Selecciona cada nivel.')}
      <div class="water-system" data-reveal><div class="water-system__steps" role="tablist" aria-label="Niveles de la ecología del agua">${waterSteps.map((step, index) => `<button class="${index === 0 ? 'is-active' : ''}" data-water-step="${index}" role="tab" aria-selected="${index === 0}"><span>${step.icon}</span><strong>${step.title}</strong></button>${index < waterSteps.length - 1 ? '<i aria-hidden="true">→</i>' : ''}`).join('')}</div><div class="water-system__detail" role="tabpanel" aria-live="polite"></div><div class="water-system__links">${entityButton('concept', 'stillsuits', 'El traje destilador')}${entityButton('concept', 'ecology', 'El proyecto ecológico')}${entityButton('character', 'kynes', 'La Dra. Liet-Kynes')}</div></div>
    </section>

    <section class="vision-explainer section-space">
      ${sectionHeading('05.4', 'Cómo leer las visiones', 'Ver no es saberlo todo', 'El caso de Jamis es la mejor guía para no confundir una imagen del futuro con un destino literal.')}
      <div class="vision-comparison" data-reveal><div><span class="eyebrow">En la visión</span><h3>Jamis como guía</h3><p>Durante la tormenta, Paul recibe de él una enseñanza sobre el desierto. La imagen sugiere cercanía y aprendizaje.</p>${entityButton('event', 'coriolis-storm', 'Revisar la tormenta')}</div><div class="vision-comparison__divide"><span>≠</span><small>NO COINCIDE<br>LITERALMENTE</small></div><div><span class="eyebrow">En la realidad</span><h3>Jamis como adversario</h3><p>Jamis desafía la admisión de los forasteros y Paul lo mata en el duelo. La visión aporta una lección, pero no anticipa la relación real.</p>${entityButton('event', 'jamis-duel', 'Revisar el duelo')}</div></div>
      <p class="interpretation-note">${sourceBadge('interpretation')} Por este contraste, la lectura más coherente es que las visiones ofrecen posibilidades o fragmentos, no una grabación infalible del porvenir.</p>
    </section>

    <section class="glossary-section section-space">
      ${sectionHeading('05.5', 'Glosario esencial', 'Términos para seguir la película', 'Despliega cada término o abre su ficha completa para ver acontecimientos relacionados.')}
      <div class="glossary">${glossary.map((concept) => `<details class="glossary-item" data-reveal><summary><span class="glossary-item__icon" aria-hidden="true">${concept.icon}</span><span><strong>${concept.title}</strong><small>${concept.subtitle}</small></span>${icon('plus')}</summary><div class="glossary-item__content"><p>${concept.summary}</p><p>${concept.explanation[0]}</p><p><strong>Importancia:</strong> ${concept.importance}</p>${entityButton('concept', concept.id, 'Abrir ficha completa')}</div></details>`).join('')}</div>
    </section>
  </div>`;
  const map = createConceptMap(container.querySelector('#concept-map'), { onSelect });
  const detail = container.querySelector('.water-system__detail');
  function selectWater(index) {
    const step = waterSteps[index];
    container.querySelectorAll('[data-water-step]').forEach((button) => { const active = Number(button.dataset.waterStep) === index; button.classList.toggle('is-active', active); button.setAttribute('aria-selected', String(active)); });
    detail.innerHTML = `<span>${step.icon}</span><div><h4>${step.title}</h4><p>${step.text}</p></div>`;
  }
  const handler = (event) => { const button = event.target.closest('[data-water-step]'); if (button) selectWater(Number(button.dataset.waterStep)); };
  container.addEventListener('click', handler); selectWater(0);
  return () => { map.destroy(); container.removeEventListener('click', handler); };
}
