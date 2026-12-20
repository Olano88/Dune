import { characters, directConsequences, entityTypes, events, filterByPart, getEntity, getEntityName, locationMap, matchesPart, stages, partLabel } from '../data/index.js';
import { characterForPart } from '../data/characters.js';
import { entityButton, icon, sourceBadge, entityPartBadge } from '../utils/dom.js';

function links(items, type, part) {
  const visible = items.filter((id) => {
    const item = getEntity(type, id);
    return item && matchesPart(item, part);
  });
  if (!visible.length) return '<p class="muted">Sin entradas en la selección actual.</p>';
  return `<div class="related-links">${visible.map((id) => entityButton(type, id, getEntityName(type, id))).join('')}</div>`;
}

function paragraphList(items = []) {
  return items.map((paragraph) => `<p>${paragraph}</p>`).join('');
}

function definitionGroups(groups) {
  return groups.map(([title, items]) => `<section class="detail-group"><h3>${title}</h3><ul class="detail-list">${items.map((item) => `<li>${item}</li>`).join('')}</ul></section>`).join('');
}

function eventMiniGraph(event, part) {
  const causes = event.causes.filter((id) => matchesPart(getEntity('event', id), part));
  const outcomes = directConsequences(event.id, part).map((item) => item.id);
  return `<div class="mini-causal" aria-label="Cadena causal directa">
    <div><span class="mini-causal__label">Antecedentes directos</span>${causes.length ? links(causes, 'event', part) : '<p class="muted">Es un punto de partida o un antecedente de carácter personal.</p>'}</div>
    <div class="mini-causal__current"><span>${String(event.order).padStart(2, '0')}</span><strong>${event.title}</strong></div>
    <div><span class="mini-causal__label">Continúa en</span>${outcomes.length ? links(outcomes, 'event', part) : '<p class="muted">Continúa en la siguiente parte o cierre de la historia.</p>'}</div>
  </div>`;
}

function characterTemplate(item, part) {
  const relatedEvents = filterByPart(events, part).filter((event) => event.participants.includes(item.id));
  const profile = characterForPart(item, part);
  const sequel = characterForPart(item, 'part2');
  const showSequel = part === 'all' && item.parts?.includes('part2') && sequel.arc !== item.arc;
  const showPortrait = item.id !== 'shaddam' || part !== 'part1';
  const portrait = item.image && showPortrait ? `
    <figure class="detail-portrait">
      <img class="detail-portrait__image" src="${item.image}" alt="${item.imageAlt || `Retrato de ${item.name}`}" loading="lazy" />
      <figcaption class="detail-portrait__meta">
        ${item.actor ? `<strong>${item.actor}</strong><span>Interpreta a ${item.name}</span>` : `<strong>${item.name}</strong>`}
        ${item.imageCredit ? `<small>${item.imageCredit}</small>` : ''}
      </figcaption>
    </figure>` : '';
  return `<div class="detail-meta-row">${sourceBadge(item.status)} ${entityPartBadge(item)}</div>
    <p class="detail-panel__role">${profile.role}</p><p class="detail-panel__lead">${profile.summary}</p>
    ${portrait}
    <div class="faction-pills">${item.factions.map((id) => entityButton('faction', id, getEntityName('faction', id))).join('')}</div>
    ${definitionGroups([['Motivación', [profile.motivation]], ['Recorrido en la película', [profile.arc]], ['Clave para entenderlo', [profile.keyFact]]])}
    ${showSequel ? definitionGroups([['En Parte Dos', [sequel.arc]]]) : ''}
    <section class="detail-group"><h3>Apariciones en la cronología</h3>${links(relatedEvents.map((event) => event.id), 'event', part)}</section>
    <section class="detail-group"><h3>Conceptos relacionados</h3>${links(item.concepts, 'concept', part)}</section>`;
}

function factionTemplate(item, part) {
  const members = characters.filter((character) => character.factions.includes(item.id));
  return `${sourceBadge(item.status)} ${entityPartBadge(item)}<p class="detail-panel__role">Territorio o base: ${item.home}</p><p class="detail-panel__lead">${item.description}</p>
    ${definitionGroups([['Objetivos', item.goals], ['Métodos', item.methods], ['Recursos de poder', item.resources], ['Relación con la especia', [item.spice]]])}
    <section class="detail-group"><h3>Personajes vinculados</h3>${links(members.map((member) => member.id), 'character', part)}</section>
    <section class="detail-group"><h3>Conceptos relacionados</h3>${links(item.concepts, 'concept', part)}</section>`;
}

function eventTemplate(item, part) {
  const stage = stages.find((entry) => entry.id === item.stage);
  const location = locationMap.get(item.location);
  return `${sourceBadge(item.status)} ${entityPartBadge(item)}<p class="detail-panel__role">Hito ${String(item.order).padStart(2, '0')} · ${stage?.label || ''}</p><p class="detail-panel__lead">${item.summary}</p>
    <div class="detail-prose"><p>${item.detail}</p></div>
    <section class="detail-group"><h3>Lugar</h3>${location ? links([location.id], 'location', part) : ''}</section>
    <section class="detail-group"><h3>Participantes</h3>${links(item.participants, 'character', part)}</section>
    ${eventMiniGraph(item, part)}
    ${definitionGroups([['Por qué es importante', [item.why]], ['Consecuencias', item.consequences]])}
    <section class="detail-group"><h3>Conceptos para profundizar</h3>${links(item.concepts, 'concept', part)}</section>`;
}

function conceptTemplate(item, part) {
  return `${sourceBadge(item.status)} ${entityPartBadge(item)}<p class="detail-panel__role">${item.subtitle}</p><p class="detail-panel__lead">${item.summary}</p>
    <div class="detail-prose">${paragraphList(item.explanation)}</div>
    ${definitionGroups([['Por qué importa', [item.importance]], ['Cómo lo presenta la película', [item.inFilm]]])}
    <section class="detail-group"><h3>Conexiones conceptuales</h3>${links(item.related, 'concept', part)}</section>
    <section class="detail-group"><h3>Dónde aparece</h3>${links(item.events, 'event', part)}</section>`;
}

function chapterTemplate(item, part) {
  return `${sourceBadge('film')} ${entityPartBadge(item)}<p class="detail-panel__role">Capítulo ${item.number} · ${item.subtitle}</p><p class="detail-panel__lead">${item.intro}</p><div class="detail-prose">${paragraphList(item.paragraphs)}</div>
    <button class="button button--primary" data-goto-section="historia" data-anchor="chapter-${item.id}">Leer en el recorrido narrativo ${icon('arrow')}</button>
    <section class="detail-group"><h3>Acontecimientos del capítulo</h3>${links(item.events, 'event', part)}</section>`;
}

function locationTemplate(item, part) {
  const relatedEvents = events.filter((event) => event.location === item.id);
  return `${sourceBadge(item.status)} ${entityPartBadge(item)}<p class="detail-panel__role">${item.type === 'planeta' ? 'Mundo del universo' : 'Lugar de Arrakis'}</p><p class="detail-panel__lead">${item.summary}</p><div class="detail-prose"><p>${item.detail}</p></div>
    ${item.image ? `<img class="detail-panel__image" src="${item.image}" alt="Ilustración original de ${item.name}" />` : ''}
    ${relatedEvents.length ? `<section class="detail-group"><h3>Acontecimientos situados aquí</h3>${links(relatedEvents.map((event) => event.id), 'event', part)}</section>` : '<p class="notice">La posición en el mapa es narrativa y orientativa, no una ubicación geográfica oficial.</p>'}`;
}

const templates = { character: characterTemplate, faction: factionTemplate, event: eventTemplate, concept: conceptTemplate, chapter: chapterTemplate, location: locationTemplate };

export function createDetailPanel(dialog, { onClose, onGoSection }) {
  const content = dialog.querySelector('.entity-dialog__content');
  const title = dialog.querySelector('.entity-dialog__title');
  const kicker = dialog.querySelector('.entity-dialog__kicker');
  let current = null;
  let closingProgrammatically = false;

  dialog.querySelector('[data-close-dialog]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { if (!closingProgrammatically) onClose(current); current = null; closingProgrammatically = false; });
  content.addEventListener('click', (event) => {
    const button = event.target.closest('[data-goto-section]');
    if (!button) return;
    closingProgrammatically = true;
    dialog.close();
    onGoSection(button.dataset.gotoSection, button.dataset.anchor);
  });

  return {
    open(type, id, part) {
      const item = getEntity(type, id);
      if (!item || !matchesPart(item, part)) return;
      current = { type, id };
      kicker.textContent = `${entityTypes[type].label} · ${partLabel(item)}`;
      title.textContent = item.name || item.title;
      content.innerHTML = templates[type](item, part);
      if (!dialog.open) dialog.showModal();
      dialog.querySelector('.entity-dialog__body').scrollTop = 0;
    },
    close() { if (dialog.open) dialog.close(); },
    get current() { return current; },
  };
}
