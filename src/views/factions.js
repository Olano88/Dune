import { factions, relationTypes, filterByPart } from '../data/index.js';
import { entityButton, escapeHTML, icon, sectionHeading, sourceBadge, renderSpoilerNotice, pageSummary, pageIndex, nextStep, routeGuide, term } from '../utils/dom.js';
import { createRelationshipNetwork } from '../visualizations/relationship-network.js';

export function renderFactions(container, { onSelect, part = 'all', showPartPrompt = false }) {
  const visibleFactions = filterByPart(factions, part);
  container.innerHTML = `<div class="page-shell page-top">
    <div class="page-intro page-intro--wide"><p class="eyebrow">Archivo 02 · Lealtades y ambiciones</p><h1>¿Quién quiere qué<br><em>y contra quién?</em></h1><p>Las facciones explican la guerra: qué persigue cada bando, qué recursos usa y dónde chocan sus intereses.</p><div class="intro-meta">${sourceBadge('film')}<span>${visibleFactions.length} facciones</span><span>red y comparador</span></div>${renderSpoilerNotice(part, { showPartPrompt })}</div>
    ${routeGuide('facciones')}
    ${pageSummary('Cómo leer esta sección:', [
      'Empieza por las fuerzas para entender objetivos y métodos.',
      'Usa la red para ver conexiones entre bandos y personajes.',
      'El comparador sirve para dudas rápidas: Atreides vs Harkonnen, etc.'
    ])}
    ${pageIndex([['#facciones-fuerzas','Las fuerzas'],['#facciones-red','Red de relaciones'],['#facciones-comparador','Comparador']])}

    <section class="section-space faction-library" id="facciones-fuerzas">
      ${sectionHeading('02.1', 'Las fuerzas', 'Objetivos que chocan', 'Abre una facción para ver su método, recursos y relación con la especia. Los perfiles individuales están en la sección Personajes.')}
      <div class="faction-grid">${visibleFactions.map((faction) => {
        return `<article class="faction-card" style="--faction-color:${faction.color}" data-reveal>
          <div class="faction-card__top"><span class="faction-card__mark">${faction.mark}</span><span class="faction-card__home">${faction.home}</span></div><h3>${faction.name}</h3><p class="faction-card__tagline">${faction.tagline}</p><p>${faction.summary}</p>
          <div class="faction-card__goal"><span>Objetivo principal</span><strong>${faction.goals[0]}</strong></div>
          ${entityButton('faction', faction.id, 'Abrir ficha')}
        </article>`;
      }).join('')}</div>
    </section>

    <section class="network-section section-space" id="facciones-red">
      ${sectionHeading('02.2', 'Red de relaciones', 'Conexiones, con filtro', 'Filtra primero. Toca un nodo para ver su ficha. Arrastra para mover; usa zoom si lo necesitas.')}
      <div class="network-toolbar" data-reveal>
        <label>Facción<select id="network-faction"><option value="all">Todas</option>${visibleFactions.map((faction) => `<option value="${faction.id}">${faction.name}</option>`).join('')}</select></label>
        <label>Tipo de vínculo<select id="network-relation"><option value="all">Todos</option>${Object.entries(relationTypes).filter(([id]) => id !== 'pertenencia').map(([id, relation]) => `<option value="${id}">${relation.label}</option>`).join('')}</select></label>
        <div class="network-toolbar__buttons"><button class="icon-button" id="network-zoom-in" aria-label="Ampliar">${icon('plus')}</button><button class="icon-button" id="network-zoom-out" aria-label="Reducir">-</button><button class="icon-button" id="network-reset" aria-label="Restablecer">${icon('reset')}</button></div>
      </div>
      <div class="network-frame" data-reveal>
        <div class="network-frame__status"><span><i></i>RED ACTIVA</span><span>Toca un nodo para abrir ficha</span></div>
        <div id="relationship-network"></div>
        <details class="diagram-data"><summary>Ver lista textual ${icon('plus')}</summary><ul class="network-accessible-list"></ul></details>
      </div>
    </section>

    <section class="compare-section section-space" id="facciones-comparador">
      ${sectionHeading('02.3', 'Comparador', 'Dos fuerzas, cara a cara', 'Útil para responder rápido: ¿en qué se diferencian?')}
      <div class="comparison" data-reveal><div class="comparison__controls"><label>Facción A<select id="compare-a">${visibleFactions.map((faction, i) => `<option value="${faction.id}" ${i === 0 ? 'selected' : ''}>${faction.name}</option>`).join('')}</select></label><span aria-hidden="true">·</span><label>Facción B<select id="compare-b">${visibleFactions.map((faction, i) => `<option value="${faction.id}" ${i === 1 ? 'selected' : ''}>${faction.name}</option>`).join('')}</select></label></div><div id="comparison-table"></div></div>
    </section>

    ${nextStep('Siguiente paso', 'Conoce los rostros del conflicto', 'Ya sabes qué quiere cada bando. Ahora puedes ver quiénes son las personas que sostienen esas lealtades.', `<button class="button button--primary" data-goto-route="personajes">Ir a Personajes ${icon('arrow')}</button>`, `<button class="button button--ghost" data-goto-route="cronologia">Ir a Cronología</button>`)}
  </div>`;

  const network = createRelationshipNetwork(container.querySelector('#relationship-network'), { onSelect, part });
  const factionSelect = container.querySelector('#network-faction');
  const relationSelect = container.querySelector('#network-relation');
  const updateNetwork = () => network.update({ faction: factionSelect.value, relation: relationSelect.value });
  factionSelect.addEventListener('change', updateNetwork);
  relationSelect.addEventListener('change', updateNetwork);
  container.querySelector('#network-zoom-in').addEventListener('click', () => network.zoomIn());
  container.querySelector('#network-zoom-out').addEventListener('click', () => network.zoomOut());
  container.querySelector('#network-reset').addEventListener('click', () => network.reset());

  const clickHandler = (event) => {
  };
  container.addEventListener('click', clickHandler);

  const compareA = container.querySelector('#compare-a');
  const compareB = container.querySelector('#compare-b');
  function compare() {
    const a = visibleFactions.find((item) => item.id === compareA.value) || visibleFactions[0];
    const b = visibleFactions.find((item) => item.id === compareB.value) || visibleFactions[1] || visibleFactions[0];
    if (!a || !b) return;
    const rows = [['Objetivos', 'goals'], ['Métodos', 'methods'], ['Recursos', 'resources']];
    container.querySelector('#comparison-table').innerHTML = `<div class="comparison__head" style="--color-a:${a.color};--color-b:${b.color}"><div><span>${a.mark}</span><h3>${a.name}</h3></div><span class="comparison__versus">VS</span><div><span>${b.mark}</span><h3>${b.name}</h3></div></div>
      ${rows.map(([label, key]) => `<div class="comparison__row"><div><ul>${a[key].map((value) => `<li>${value}</li>`).join('')}</ul></div><span>${label}</span><div><ul>${b[key].map((value) => `<li>${value}</li>`).join('')}</ul></div></div>`).join('')}
      <div class="comparison__row"><div><p>${a.spice}</p></div><span>Especia</span><div><p>${b.spice}</p></div></div>`;
  }
  compareA.addEventListener('change', compare); compareB.addEventListener('change', compare); compare();
  return () => { network.destroy(); container.removeEventListener('click', clickHandler); };
}
