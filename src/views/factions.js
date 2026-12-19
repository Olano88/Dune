import { characters, factions, relationTypes, relationships, filterByPart } from '../data/index.js';
import { entityButton, escapeHTML, icon, sectionHeading, sourceBadge, renderSpoilerNotice, pageSummary, pageIndex, nextStep, routeGuide, term } from '../utils/dom.js';
import { createRelationshipNetwork } from '../visualizations/relationship-network.js';

function characterCard(character) {
  const faction = factions.find((item) => item.id === character.faction) || factions[0];
  return `<article class="character-card" data-character-card data-name="${character.name.toLowerCase()}" data-factions="${character.factions.join(' ')}" data-reveal>
    <button class="character-card__button" data-entity-type="character" data-entity-id="${character.id}" aria-label="Abrir ficha de ${character.name}">
      <span class="character-card__portrait" style="--faction-color:${faction.color}"><span>${character.initials}</span><i aria-hidden="true"></i></span>
      <span class="character-card__meta"><span>${faction.name}</span><span>${character.factions.length > 1 ? 'DOBLE VÍNCULO' : 'PERSONAJE'}</span></span>
      <strong>${character.name}</strong><span class="character-card__role">${character.role}</span><span class="character-card__summary">${character.summary}</span><span class="character-card__open">Ver ficha ${icon('arrow')}</span>
    </button>
  </article>`;
}

export function renderFactions(container, { onSelect, part = 'all', showPartPrompt = false }) {
  const visibleFactions = filterByPart(factions, part);
  const visibleCharacters = filterByPart(characters, part);
  container.innerHTML = `<div class="page-shell page-top">
    <div class="page-intro page-intro--wide"><p class="eyebrow">Archivo 02 · Lealtades y ambiciones</p><h1>Quién quiere qué,<br><em>y contra quién.</em></h1><p>Las facciones explican la guerra. Los personajes la hacen humana. Usa filtros para no ver todo a la vez.</p><div class="intro-meta">${sourceBadge('film')}<span>${visibleFactions.length} facciones</span><span>${visibleCharacters.length} perfiles</span></div>${renderSpoilerNotice(part, { showPartPrompt })}</div>
    ${routeGuide('facciones')}
    ${pageSummary('Cómo leer esta sección:', [
      'Empieza por las 5 fuerzas para entender objetivos.',
      'Luego usa la red para ver conexiones (solo si necesitas detalle).',
      'El comparador sirve para dudas rápidas: Atreides vs Harkonnen, etc.'
    ])}
    ${pageIndex([['#facciones-fuerzas','Las fuerzas'],['#facciones-red','Red de relaciones'],['#facciones-comparador','Comparador'],['#facciones-personajes','Personajes']])}

    <section class="section-space faction-library" id="facciones-fuerzas">
      ${sectionHeading('02.1', 'Las fuerzas', 'Objetivos que chocan', 'Abre una facción para ver su método, recursos y relación con la especia.')}
      <div class="faction-grid">${visibleFactions.map((faction) => {
        const members = visibleCharacters.filter((character) => character.factions.includes(faction.id));
        return `<article class="faction-card" style="--faction-color:${faction.color}" data-reveal>
          <div class="faction-card__top"><span class="faction-card__mark">${faction.mark}</span><span class="faction-card__home">${faction.home}</span></div><h3>${faction.name}</h3><p class="faction-card__tagline">${faction.tagline}</p><p>${faction.summary}</p>
          <div class="faction-card__goal"><span>Objetivo principal</span><strong>${faction.goals[0]}</strong></div>
          <div class="faction-card__members"><span>Vínculos</span><div>${members.slice(0, 6).map((member) => `<button title="${member.name}" data-entity-type="character" data-entity-id="${member.id}">${member.initials}</button>`).join('')}</div></div>
          ${entityButton('faction', faction.id, 'Abrir ficha')}
        </article>`;
      }).join('')}</div>
    </section>

    <section class="network-section section-space" id="facciones-red">
      ${sectionHeading('02.2', 'Red de relaciones', 'Conexiones, con filtro', 'Filtra primero. Toca un nodo para ver su ficha. Arrastra para mover; usa zoom si lo necesitas.')}
      <div class="network-toolbar" data-reveal>
        <label>Facción<select id="network-faction"><option value="all">Todas</option>${visibleFactions.map((faction) => `<option value="${faction.id}">${faction.name}</option>`).join('')}</select></label>
        <label>Tipo de vínculo<select id="network-relation"><option value="all">Todos</option>${Object.entries(relationTypes).filter(([id]) => id !== 'pertenencia').map(([id, relation]) => `<option value="${id}">${relation.label}</option>`).join('')}</select></label>
        <div class="network-toolbar__buttons"><button class="icon-button" id="network-zoom-in" aria-label="Ampliar">${icon('plus')}</button><button class="icon-button" id="network-zoom-out" aria-label="Reducir">−</button><button class="icon-button" id="network-reset" aria-label="Restablecer">${icon('reset')}</button></div>
      </div>
      <div class="network-frame" data-reveal>
        <div class="network-frame__status"><span><i></i>RED ACTIVA</span><span>Toca un nodo para abrir ficha</span></div>
        <div id="relationship-network"></div>
        <details class="diagram-data"><summary>Ver lista textual ${icon('plus')}</summary><ul class="network-accessible-list"></ul></details>
      </div>
    </section>

    <section class="compare-section section-space" id="facciones-comparador">
      ${sectionHeading('02.3', 'Comparador', 'Dos fuerzas, cara a cara', 'Útil para responder rápido: ¿en qué se diferencian?')}
      <div class="comparison" data-reveal><div class="comparison__controls"><label>Facción A<select id="compare-a">${visibleFactions.map((faction, i) => `<option value="${faction.id}" ${i === 0 ? 'selected' : ''}>${faction.name}</option>`).join('')}</select></label><span aria-hidden="true">↔</span><label>Facción B<select id="compare-b">${visibleFactions.map((faction, i) => `<option value="${faction.id}" ${i === 1 ? 'selected' : ''}>${faction.name}</option>`).join('')}</select></label></div><div id="comparison-table"></div></div>
    </section>

    <section class="character-library section-space" id="facciones-personajes">
      ${sectionHeading('02.4', 'Personajes', 'Busca por nombre o facción', 'Toca una tarjeta para abrir su ficha.')}
      <div class="library-toolbar" data-reveal><label class="library-search">${icon('search')}<input type="search" id="character-search" placeholder="Buscar personaje..." aria-label="Buscar personaje" /></label><div class="filter-chips" role="group" aria-label="Filtrar por facción"><button class="is-active" data-character-faction="all" aria-pressed="true">Todos</button>${visibleFactions.map((faction) => `<button data-character-faction="${faction.id}" aria-pressed="false">${faction.name.replace('Casa ', '')}</button>`).join('')}</div></div>
      <div class="character-grid" id="character-grid">${visibleCharacters.map(characterCard).join('')}</div><p class="library-empty" id="character-empty" hidden>No hay personajes que coincidan con este filtro.</p>
    </section>
    ${nextStep('Siguiente paso', 'Mira el orden y las causas', 'Ya sabes quién es quién. Ahora conviene ver cómo sus decisiones encadenan la historia.', `<button class="button button--primary" data-goto-route="cronologia">Ir a Cronología ${icon('arrow')}</button>`, `<button class="button button--ghost" data-goto-route="historia">Volver a Historia</button>`)}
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
    const indexLink = event.target.closest('[data-page-index-link]');
    if (indexLink) { event.preventDefault(); container.querySelector(indexLink.getAttribute('href'))?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); return; }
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
    const a = visibleFactions.find((item) => item.id === compareA.value) || visibleFactions[0];
    const b = visibleFactions.find((item) => item.id === compareB.value) || visibleFactions[1] || visibleFactions[0];
    if (!a || !b) return;
    const rows = [['Objetivos', 'goals'], ['Métodos', 'methods'], ['Recursos', 'resources']];
    container.querySelector('#comparison-table').innerHTML = `<div class="comparison__head" style="--color-a:${a.color};--color-b:${b.color}"><div><span>${a.mark}</span><h3>${a.name}</h3></div><span class="comparison__versus">VS</span><div><span>${b.mark}</span><h3>${b.name}</h3></div></div>
      ${rows.map(([label, key]) => `<div class="comparison__row"><div><ul>${a[key].map((value) => `<li>${value}</li>`).join('')}</ul></div><span>${label}</span><div><ul>${b[key].map((value) => `<li>${value}</li>`).join('')}</ul></div></div>`).join('')}
      <div class="comparison__row"><div><p>${a.spice}</p></div><span>Especia</span><div><p>${b.spice}</p></div></div>`;
  }
  compareA.addEventListener('change', compare); compareB.addEventListener('change', compare); compare();
  return () => { network.destroy(); searchInput.removeEventListener('input', filterCharacters); container.removeEventListener('click', clickHandler); };
}
