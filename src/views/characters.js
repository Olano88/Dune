import { characters, characterGroupModes, factionMap, filterByPart, groupCharacters } from '../data/index.js';
import { characterForPart } from '../data/characters.js';
import { entityPartBadge, icon, pageIndex, pageSummary, renderSpoilerNotice, routeGuide, sectionHeading, sourceBadge } from '../utils/dom.js';

const PART_ORDER = { part1: 0, part2: 1, both: 2 };

function itemPartsSafe(item) {
  if (item.parts?.includes('part1') && item.parts?.includes('part2')) return 'both';
  if (item.parts?.includes('part2') || item.part === 'part2') return 'part2';
  return 'part1';
}

function groupLabel(group, mode) {
  if (mode === 'faction') return { mark: factionMap.get(group.id)?.mark || '◇', color: group.color || 'var(--gold)' };
  return { mark: '◇', color: 'var(--gold-light)' };
}

function card(item, part) {
  const primaryFaction = factionMap.get(item.faction);
  const factionColor = primaryFaction?.color || 'var(--gold)';
  const secondary = (item.factions || []).filter((id) => id !== item.faction).map((id) => factionMap.get(id)?.name).filter(Boolean);
  const picture = item.id === 'shaddam' && part === 'part1' ? null : item.image;
  const actor = item.id === 'shaddam' ? 'Christopher Walken · Parte Dos' : item.actor;
  return `
    <article class="person-card" data-person-card style="--faction-color:${factionColor}">
      <button class="person-card__button" data-entity-type="character" data-entity-id="${item.id}" aria-label="Abrir ficha de ${item.name}">
        <span class="person-card__media">
          ${picture ? `<img src="${picture}" alt="" loading="lazy" />` : `<span class="person-card__fallback" aria-hidden="true">${item.initials}</span>`}
        </span>
        <span class="person-card__body">
          ${entityPartBadge(item)}
          <strong class="person-card__name">${item.name}</strong>
          <span class="person-card__role">${item.role}</span>
          <span class="person-card__meta">${[primaryFaction?.name, actor].filter(Boolean).join(' · ')}</span>
          <span class="person-card__summary">${item.summary}</span>
          ${secondary.length ? `<span class="person-card__links">También vinculado a ${secondary.join(', ')}</span>` : ''}
          <span class="person-card__open">Ver ficha ${icon('arrow')}</span>
        </span>
      </button>
    </article>`;
}

function renderGroups(container, items, mode, part) {
  const groups = groupCharacters(items, mode);
  const host = container.querySelector('#character-groups');
  host.innerHTML = groups.map((group) => {
    const meta = groupLabel(group, mode);
    return `
      <section class="character-group" data-character-group style="--group-color:${meta.color}">
        <header class="character-group__header">
          <div class="character-group__title">
            <span class="character-group__mark" aria-hidden="true">${meta.mark}</span>
            <div>
              <p class="eyebrow">${group.items.length} ${group.items.length === 1 ? 'personaje' : 'personajes'}</p>
              <h3>${group.title}</h3>
            </div>
          </div>
          <p class="character-group__description">${group.description || ''}</p>
        </header>
        <div class="character-grid character-grid--portraits">${group.items.map((item) => card(item, part)).join('')}</div>
      </section>`;
  }).join('');
}

export function renderCharacters(container, { part = 'all', showPartPrompt = false }) {
  const visible = filterByPart(characters, part).map((item) => characterForPart(item, part))
    .sort((a, b) => (PART_ORDER[itemPartsSafe(a)] - PART_ORDER[itemPartsSafe(b)]) || a.name.localeCompare(b.name, 'es'));
  container.innerHTML = `
    <div class="page-shell page-top">
      <div class="page-intro page-intro--wide">
        <h1>Personajes de <em>Dune</em></h1>
        <p>Consulta quién es cada personaje, qué quiere y con qué facciones se relaciona.</p>
        <div class="intro-meta">${sourceBadge('film')}<span>${visible.length} personajes visibles</span><span>agrupación por facción o relación</span></div>
        ${renderSpoilerNotice(part, { showPartPrompt })}
      </div>
      ${routeGuide('personajes')}
      ${pageSummary('Cómo usar esta sección:', [
        'Explora por facción para ver quién sirve a cada bando.',
        'Cambia a linaje o rol narrativo para entender relaciones y funciones en la historia.',
        'Abre una ficha para ver motivación, arco, apariciones y conexiones.'
      ])}
      ${pageIndex([['#personajes-archivo','Archivo de personajes'],['#personajes-nota','Nota sobre imágenes']])}

      <section class="section-space" id="personajes-archivo">
        ${sectionHeading('03.1', 'Archivo de personajes', 'Busca y agrupa', 'Filtra por nombre, actor o facción. La agrupación cambia la lectura sin perder las fichas individuales.')}
        <div class="library-toolbar library-toolbar--characters" data-reveal>
          <label class="library-search">${icon('search')}<input type="search" id="character-search" placeholder="Buscar por nombre, actor o rol..." aria-label="Buscar personaje" /></label>
          <label class="library-select">Agrupar por
            <select id="character-group-mode">
              ${characterGroupModes.map((mode) => `<option value="${mode.id}">${mode.label}</option>`).join('')}
            </select>
          </label>
        </div>
        <div class="filter-chips" role="group" aria-label="Filtrar por facción" data-reveal>
          <button class="is-active" data-character-faction="all" aria-pressed="true">Todas</button>
          ${Array.from(new Set(visible.flatMap((item) => item.factions))).map((id) => {
            const faction = factionMap.get(id);
            return faction ? `<button data-character-faction="${id}" aria-pressed="false">${faction.name.replace('Casa ', '')}</button>` : '';
          }).join('')}
        </div>
        <div class="character-results-bar" data-reveal>
          <span id="character-results-count">${visible.length} personajes</span>
          <span class="muted">Toca una tarjeta para abrir su ficha completa.</span>
        </div>
        <div id="character-groups" class="character-groups"></div>
        <p class="library-empty" id="character-empty" hidden>No hay personajes que coincidan con este filtro.</p>
      </section>

      <section class="section-space section-note" id="personajes-nota" data-reveal>
        <div class="note-card">
          <p class="eyebrow">Nota de uso</p>
          <h3>Imágenes promocionales</h3>
          <p>Las fotografías usadas en esta sección proceden de material promocional oficial de <em>Dune</em> (2021) y <em>Dune: Parte Dos</em> (2024), atribuido a Warner Bros. / Legendary Pictures y descargado desde fuentes públicas de prensa/fandom para identificación visual dentro de este proyecto educativo.</p>
        </div>
      </section>
    </div>`;

  let faction = 'all';
  let groupMode = 'faction';
  let query = '';
  const search = container.querySelector('#character-search');
  const groupSelect = container.querySelector('#character-group-mode');
  const count = container.querySelector('#character-results-count');
  const empty = container.querySelector('#character-empty');

  function apply() {
    const normalized = query.trim().toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const filtered = visible.filter((item) => {
      const haystack = `${item.name} ${item.shortName || ''} ${item.actor || ''} ${item.role} ${item.summary}`.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      const matchesQuery = !normalized || haystack.includes(normalized);
      const matchesFaction = faction === 'all' || (item.factions || []).includes(faction);
      return matchesQuery && matchesFaction;
    });
    renderGroups(container, filtered, groupMode, part);
    count.textContent = `${filtered.length} ${filtered.length === 1 ? 'personaje' : 'personajes'}`;
    empty.hidden = filtered.length !== 0;
  }

  const onSearch = (event) => { query = event.target.value; apply(); };
  const onGroup = (event) => { groupMode = event.target.value; apply(); };
  search.addEventListener('input', onSearch);
  groupSelect.addEventListener('change', onGroup);

  const clickHandler = (event) => {
    const filter = event.target.closest('[data-character-faction]');
    if (!filter) return;
    faction = filter.dataset.characterFaction;
    container.querySelectorAll('[data-character-faction]').forEach((button) => {
      const active = button === filter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    apply();
  };
  container.addEventListener('click', clickHandler);
  apply();
  return () => {
    search.removeEventListener('input', onSearch);
    groupSelect.removeEventListener('change', onGroup);
    container.removeEventListener('click', clickHandler);
  };
}
