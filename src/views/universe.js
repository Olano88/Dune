import { factionRelationships, relationTypes } from '../data/index.js';
import { entityButton, icon, sectionHeading, sourceBadge, renderSpoilerNotice, pageSummary, pageIndex, nextStep, routeGuide, term } from '../utils/dom.js';
import { createArrakisMap } from '../visualizations/arrakis-map.js';
import { createPoliticalSystem } from '../visualizations/political-system.js';
import { createSpiceCycle } from '../visualizations/spice-cycle.js';

export function renderUniverse(container, { onSelect }) {
  container.innerHTML = `<div class="page-shell page-top">
    <div class="page-intro"><p class="eyebrow">Archivo 01 · El tablero imperial</p><h1>Un recurso.<br><em>Todo el poder.</em></h1><p>La humanidad se ha extendido por numerosos mundos bajo un orden feudal interestelar. En el año 10191, el Emperador mueve una pieza sobre el tablero y convierte Arrakis en el centro de una conspiración.</p><div class="intro-meta">${sourceBadge('film')}<span>Lectura: 7 min</span><span>3 visualizaciones interactivas</span></div>
    ${routeGuide('universo')}</div>

    <section class="universe-basics" id="universo-bafísico" data-reveal>
      <article><span>01</span><h3>El Imperio</h3><p>Una estructura política presidida por el Emperador y sostenida por el equilibrio entre sus instituciones y las Grandes Casas.</p></article>
      <article><span>02</span><h3>El Emperador</h3><p>Shaddam IV puede conceder el gobierno de Arrakis. Su prestigio y sus Sardaukar hacen que su voluntad determine la supervivencia de una Casa.</p></article>
      <article><span>03</span><h3>Las Grandes Casas</h3><p>Familias nobles que gobiernan territorios y administran recursos. Atreides y Harkonnen son dos de ellas; su rivalidad ofrece una cobertura al plan imperial.</p></article>
      <article><span>04</span><h3>Arrakis</h3><p>Un mundo desértico habitado por los Fremen y por los gusanos. Su especia lo convierte en un lugar estratégico pese a sus condiciones extremas.</p></article>
    </section>

    <section class="section-space diagram-section" id="universo-poder">
      ${sectionHeading('01.1', 'Relaciones de poder', 'El trono mueve las piezas', 'Las líneas muestran cooperación, hostilidad e influencia. No todas las alianzas son públicas ni todas las jerarquías implican lealtad.')}
      <div class="diagram-frame" data-reveal>
        <div class="diagram-frame__bar"><div><span class="status-dot"></span>MAPA POLÍTICO / INTERACTIVO</div><div class="diagram-legend">${Object.entries(relationTypes).filter(([id]) => ['lealtad', 'rivalidad', 'control', 'profecia'].includes(id)).map(([, relation]) => `<span><i style="--relation-color:${relation.color}"></i>${relation.label}</span>`).join('')}</div></div>
        <div id="political-system"></div>
        <div class="diagram-readout" aria-live="polite"><span>Explora las conexiones de cada facción y abre su ficha para conocer su papel.</span></div>
        <details class="diagram-data"><summary>Consultar las relaciones en formato texto ${icon('plus')}</summary><ul>${factionRelationships.map((relation) => `<li><strong>${relation.source} ↔ ${relation.target}:</strong> ${relation.label}</li>`).join('')}</ul></details>
      </div>
      <aside class="insight-strip" data-reveal><span class="insight-strip__mark">!</span><div><strong>La clave que cambia la lectura</strong><p>La guerra no enfrenta únicamente a Atreides y Harkonnen. El Emperador utiliza a una Casa para eliminar la amenaza política que percibe en la otra.</p></div>${entityButton('event', 'harkonnen-bargain', 'Ver la alianza secreta')}</aside>
    </section>

    <section class="section-space spice-section" id="universo-especia">
      ${sectionHeading('01.2', 'Economía del melange', 'Por qué todos necesitan Arrakis', 'Selecciona cada eslabón. El circuito explica cómo una sustancia local se transforma en dependencia interestelar y conflicto político.')}
      <div id="spice-cycle" class="spice-cycle" data-reveal></div>
    </section>

    <section class="world-comparison section-space">
      ${sectionHeading('01.3', 'Dos mundos, dos identidades', 'Del agua al desierto', 'El contraste visual entre Caladan y Arrakis acompaña el cambio vital de Paul.')}
      <div class="world-viewer" data-reveal>
        <div class="world-viewer__image"><img id="world-image" src="/Dune/images/caladan.svg" alt="Ilustración original de los acantilados y el mar de Caladan" /><span class="world-viewer__label">REPRESENTACIÓN ARTÍSTICA ORIGINAL</span></div>
        <div class="world-viewer__content"><div class="segmented-control" role="tablist" aria-label="Comparar mundos"><button class="is-active" data-world="caladan" role="tab" aria-selected="true">Caladan</button><button data-world="arrakis" role="tab" aria-selected="false">Arrakis</button></div><div id="world-copy" aria-live="polite"></div><div class="world-contrast"><span>AGUA</span><div><i></i><i></i><i></i><i></i><i></i></div><span>ARENA</span></div></div>
      </div>
    </section>

    <section class="section-space arrakis-section" id="universo-mapa">
      ${sectionHeading('01.4', 'Geografía narrativa', 'Un mapa para orientarse', 'Explora los lugares donde ocurre la historia. Las posiciones son esquemáticas: la película no proporciona coordenadas ni distancias exactas.')}
      <div id="arrakis-map" class="arrakis-map" data-reveal></div>
    </section>
    ${nextStep('Siguiente paso', 'Conoce a las fuerzas', 'Ahora que entiendes el tablero, mira qué quiere cada facción y quién la representa.', `<button class="button button--primary" data-goto-route="facciones">Ir a Facciones ${icon('arrow')}</button>`, `<button class="button button--ghost" data-goto-route="historia">Ir a Historia</button>`)}
  </div>`;

  const political = createPoliticalSystem(container.querySelector('#political-system'), { onSelect });
  const spice = createSpiceCycle(container.querySelector('#spice-cycle'));
  const map = createArrakisMap(container.querySelector('#arrakis-map'));
  const worlds = {
    caladan: { title: 'Caladan', subtitle: 'Hogar de los Atreides', text: 'Océanos, lluvia y una estructura de poder arraigada. Para Paul representa la infancia, la familia y una identidad todavía protegida.', image: '/Dune/images/caladan.svg', alt: 'Ilustración original de los acantilados y el mar de Caladan', facts: [['Entorno', 'Océanico y húmedo'], ['Función narrativa', 'El hogar que debe abandonar'], ['Poder', 'Tradición y lealtad Atreides']] },
    arrakis: { title: 'Arrakis', subtitle: 'El centro del conflicto', text: 'Arena, calor y especia. Su entorno exige conocimientos Fremen y deshace la seguridad de las estructuras forasteras.', image: '/Dune/images/arrakis-hero.svg', alt: 'Ilustración original de las dunas y el sol de Arrakis', facts: [['Entorno', 'Desértico y extremo'], ['Función narrativa', 'Prueba y transformación'], ['Poder', 'Especia, ecología y Fremen']] },
  };
  const copy = container.querySelector('#world-copy');
  function selectWorld(id) {
    const world = worlds[id];
    container.querySelectorAll('[data-world]').forEach((button) => { const active = button.dataset.world === id; button.classList.toggle('is-active', active); button.setAttribute('aria-selected', String(active)); });
    const image = container.querySelector('#world-image');
    image.src = world.image; image.alt = world.alt;
    copy.innerHTML = `<p class="eyebrow">${world.subtitle}</p><h3>${world.title}</h3><p>${world.text}</p><dl>${world.facts.map(([term, value]) => `<div><dt>${term}</dt><dd>${value}</dd></div>`).join('')}</dl>`;
  }
  const worldHandler = (event) => { const button = event.target.closest('[data-world]'); if (button) selectWorld(button.dataset.world); };
  container.addEventListener('click', worldHandler);
  selectWorld('caladan');
  return () => { political.destroy(); spice.destroy(); map.destroy(); container.removeEventListener('click', worldHandler); };
}
