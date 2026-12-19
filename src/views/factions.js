import { characters, factions, relationTypes, relationships } from '../data/index.js';
import { entityButton, escapeHTML, icon, sectionHeading, sourceBadge } from '../utils/dom.js';
import { createRelationshipNetwork } from '../visualizations/relationship-network.js';

function characterCard(character) {
  const faction = factions.find((item) => item.id === character.faction);
  return `<article class="character-card" data-character-card data-name="${character.name.toLowerCase()}" data-factions="${character.factions.join(' ')}" data-reveal>
    <button class="character-card__button" data-entity-type="character" data-entity-id="${character.id}" aria-label="Abrir ficha de ${character.name}">
      <span class="character-card__portrait" style="--faction-color:${faction.color}"><span>${character.initials}</span><i aria-hidden="true"></i></span>
      <span class="character-card__meta"><span>${faction.name}</span><span>${character.factions.length > 1 ? 'DOBLE VÍNCULO' : 'PERSONAJE'}</span></span>
      <strong>${character.name}</strong><span class="character-card__role">${character.role}</span><span class="character-card__summary">${character.summary}</span><span class="character-card__open">Ver motivaciones y conexiones ${icon('arrow')}</span>
    </button>
  </article>`;
}

export function renderFactions(container, { onSelect }) {
  container.innerHTML = `<div class="page-shell page-top">
    <div class="page-intro page-intro--wide"><p class="eyebrow">Archivo 02 · Lealtades y ambiciones</p><h1>Nadie lucha<br><em>por una sola causa.</em></h1><p>El destino de Arrakis depende de instituciones con objetivos distintos y de personas cuyas lealtades no siempre caben en una sola facción.</p><div class="intro-meta">${sourceBadge('film')}<span>${factions.length} facciones</span><span>${characters.length} perfiles</span></div></div>

    <section class="network-section section-space">
      ${sectionHeading('02.1', 'Mapa de relaciones', 'Toda conexión cambia el tablero', 'Filtra la red, arrastra sus nodos y usa los controles o los gestos de zoom. Selecciona cualquier nodo para abrir su historia.')}
      <div class="network-toolbar" data-reveal>
        <label>Facción<select id="network-faction"><option value="all">Todas las facciones</option>${factions.map((faction) => `<option value="${faction.id}">${faction.name}</option>`).join('')}</select></label>
        <label>Tipo de vínculo<select id="network-relation"><option value="all">Todos los vínculos</option>${Object.entries(relationTypes).filter(([id]) => id !== 'pertenencia').map(([id, relation]) => `<option value="${id}">${relation.label}</option>`).join('')}</select></label>
        <div class="network-toolbar__buttons"><button class="icon-button" id="network-zoom-in" aria-label="Ampliar la red">${icon('plus')}</button><button class="icon-button" id="network-zoom-out" aria-label="Reducir la red">−</button><button class="icon-button" id="network-reset" aria-label="Restablecer el zoom">${icon('reset')}</button></div>
      </div>
      <div class="network-frame" data-reveal>
        <div class="network-frame__status"><span><i></i>RED ACTIVA</span><span>Arrastra · Zoom · Selecciona</span></div>
        <div id="relationship-network"></div>
        <div class="network-legend">${Object.entries(relationTypes).map(([id, relation]) => `<span><i class="legend-line legend-line--${id}" style="--relation-color:${relation.color}"></i>${relation.label}</span>`).join('')}</div>
        <details class="diagram-data"><summary>Abrir versión textual de la red ${icon('plus')}</summary><ul class="network-accessible-list"></ul></details>
      </div>
    </section>

    <section class="section-space faction-library">
      ${sectionHeading('02.2', 'Las cinco fuerzas', 'Objetivos que no coinciden', 'Cada facción posee una relación diferente con Arrakis y una idea distinta de lo que significa el poder.')}
      <div class="faction-grid">${factions.map((faction) => {
        const members = characters.filter((character) => character.factions.includes(faction.id));
        return `<article class="faction-card" style="--faction-color:${faction.color}" data-reveal>
          <div class="faction-card__top"><span class="faction-card__mark">${faction.mark}</span><span class="faction-card__home">${faction.home}</span></div><h3>${faction.name}</h3><p class="faction-card__tagline">${faction.tagline}</p><p>${faction.summary}</p>
          <div class="faction-card__goal"><span>Objetivo principal</span><strong>${faction.goals[0]}</strong></div>
          <div class="faction-card__members"><span>Vínculos</span><div>${members.slice(0, 6).map((member) => `<button title="${member.name}" data-entity-type="character" data-entity-id="${member.id}">${member.initials}</button>`).join('')}</div></div>
          ${entityButton('faction', faction.id, 'Abrir análisis de la facción')}
        </article>`;
      }).join('')}</div>
    </section>

    <section class="genealogy-section section-space">
      ${sectionHeading('02.3', 'Linaje y programa genético', 'Una familia dentro de un plan', 'El árbol se limita a los vínculos necesarios para comprender la película. Jessica es concubina de Leto y madre de Paul.')}
      <div class="genealogy" data-reveal>
        <div class="genealogy__parents">
          <button data-entity-type="character" data-entity-id="leto"><span>LA</span><strong>Leto Atreides</strong><small>Padre · Duque</small></button>
          <span class="genealogy__union"><i></i><small>PAREJA</small><i></i></span>
          <button data-entity-type="character" data-entity-id="jessica"><span>LJ</span><strong>Lady Jessica</strong><small>Madre · Bene Gesserit</small></button>
        </div>
        <div class="genealogy__descent" aria-hidden="true"><span></span><i></i></div>
        <button class="genealogy__child" data-entity-type="character" data-entity-id="paul"><span>PA</span><strong>Paul Atreides</strong><small>Hijo · Heredero inesperado del programa</small></button>
        <button class="genealogy__bg" data-entity-type="faction" data-entity-id="bene-gesserit"><span>BG</span><strong>Programa Bene Gesserit</strong><small>Esperaba una hija Atreides; Paul altera ese plan.</small></button>
      </div>
    </section>

    <section class="compare-section section-space">
      ${sectionHeading('02.4', 'Comparador', 'Dos maneras de ejercer el poder', 'Compara objetivos y recursos sin reducir diferencias complejas a una puntuación numérica.')}
      <div class="comparison" data-reveal><div class="comparison__controls"><label>Facción A<select id="compare-a">${factions.map((faction) => `<option value="${faction.id}" ${faction.id === 'atreides' ? 'selected' : ''}>${faction.name}</option>`).join('')}</select></label><span aria-hidden="true">↔</span><label>Facción B<select id="compare-b">${factions.map((faction) => `<option value="${faction.id}" ${faction.id === 'harkonnen' ? 'selected' : ''}>${faction.name}</option>`).join('')}</select></label></div><div id="comparison-table"></div></div>
    </section>

    <section class="character-library section-space">
      ${sectionHeading('02.5', 'Índice de personajes', 'Conoce sus motivaciones', 'Busca por nombre o filtra por facción. Las tarjetas incluyen también dobles vínculos, como los de Jessica y Kynes.')}
      <div class="library-toolbar" data-reveal><label class="library-search">${icon('search')}<input type="search" id="character-search" placeholder="Buscar un personaje…" aria-label="Buscar personaje por nombre" /></label><div class="filter-chips" role="group" aria-label="Filtrar personajes por facción"><button class="is-active" data-character-faction="all" aria-pressed="true">Todos</button>${factions.map((faction) => `<button data-character-faction="${faction.id}" aria-pressed="false">${faction.name.replace('Casa ', '')}</button>`).join('')}</div></div>
      <div class="character-grid" id="character-grid">${characters.map(characterCard).join('')}</div><p class="library-empty" id="character-empty" hidden>No hay personajes que coincidan con este filtro.</p>
    </section>
  </div>`;

  const network = createRelationshipNetwork(container.querySelector('#relationship-network'), { onSelect });
  const factionSelect = container.querySelector('#network-faction');
  const relationSelect = container.querySelector('#network-relation');
  const updateNetwork = () => network.update({ faction: factionSelect.value, relation: relationSelect.value });
  factionSelect.addEventListener('change', updateNetwork);
  relationSelect.addEventListener('change', updateNetwork);
  container.querySelector('#network-zoom-in').addEventListener('click', () => network.zoomIn());
  container.querySelector('#network-zoom-out').addEventListener('click', () => network.zoomOut());
  container.querySelector('#network-reset').addEventListener('click', () => network.reset());

  let characterFaction = 'all';
  const searchInput = container.querySelector('#character-search');
  function filterCharacters() {
    const query = searchInput.value.trim().toLowerCase();
    let visible = 0;
    container.querySelectorAll('[data-character-card]').forEach((card) => {
      const show = (characterFaction === 'all' || card.dataset.factions.split(' ').includes(characterFaction)) && card.dataset.name.includes(query);
      card.hidden = !show;
      if (show) visible += 1;
    });
    container.querySelector('#character-empty').hidden = visible > 0;
  }
  searchInput.addEventListener('input', filterCharacters);
  const clickHandler = (event) => {
    const filter = event.target.closest('[data-character-faction]');
    if (filter) {
      characterFaction = filter.dataset.characterFaction;
      container.querySelectorAll('[data-character-faction]').forEach((button) => { const active = button === filter; button.classList.toggle('is-active', active); button.setAttribute('aria-pressed', String(active)); });
      filterCharacters();
    }
  };
  container.addEventListener('click', clickHandler);

  const compareA = container.querySelector('#compare-a');
  const compareB = container.querySelector('#compare-b');
  function compare() {
    const a = factions.find((item) => item.id === compareA.value);
    const b = factions.find((item) => item.id === compareB.value);
    const rows = [['Objetivos', 'goals'], ['Métodos', 'methods'], ['Recursos', 'resources']];
    container.querySelector('#comparison-table').innerHTML = `<div class="comparison__head" style="--color-a:${a.color};--color-b:${b.color}"><div><span>${a.mark}</span><h3>${a.name}</h3></div><span class="comparison__versus">VS</span><div><span>${b.mark}</span><h3>${b.name}</h3></div></div>
      ${rows.map(([label, key]) => `<div class="comparison__row"><div><ul>${a[key].map((value) => `<li>${value}</li>`).join('')}</ul></div><span>${label}</span><div><ul>${b[key].map((value) => `<li>${value}</li>`).join('')}</ul></div></div>`).join('')}
      <div class="comparison__row"><div><p>${a.spice}</p></div><span>Especia</span><div><p>${b.spice}</p></div></div>`;
  }
  compareA.addEventListener('change', compare); compareB.addEventListener('change', compare); compare();
  return () => { network.destroy(); factionSelect.removeEventListener('change', updateNetwork); relationSelect.removeEventListener('change', updateNetwork); searchInput.removeEventListener('input', filterCharacters); container.removeEventListener('click', clickHandler); };
}
