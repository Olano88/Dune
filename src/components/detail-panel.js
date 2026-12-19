import { characters, chapters, concepts, directConsequences, entityTypes, events, factions, getEntity, getEntityName, locationMap, stages, partLabel } from '../data/index.js';
import { entityButton, icon, sourceBadge, partBadge } from '../utils/dom.js';

function links(items, type) {
  return `<div class="related-links">${items.map((id) => entityButton(type, id, getEntityName(type, id))).join('')}</div>`;
}

function paragraphList(items = []) {
  return items.map((paragraph) => `<p>${paragraph}</p>`).join('');
}

function definitionGroups(groups) {
  return groups.map(([title, items]) => `<section class="detail-group"><h3>${title}</h3><ul class="detail-list">${items.map((item) => `<li>${item}</li>`).join('')}</ul></section>`).join('');
}

function eventMiniGraph(event) {
  const causes = event.causes;
  const outcomes = directConsequences(event.id).map((item) => item.id);
  return `<div class="mini-causal" aria-label="Cadena causal directa">
    <div><span class="mini-causal__label">Antecedentes directos</span>${causes.length ? links(causes, 'event') : '<p class="muted">Es un punto de partida o un antecedente de carácter personal.</p>'}</div>
    <div class="mini-causal__current"><span>${String(event.order).padStart(2, '0')}</span><strong>${event.title}</strong></div>
    <div><span class="mini-causal__label">Continúa en</span>${outcomes.length ? links(outcomes, 'event') : '<p class="muted">Continúa en la siguiente parte o cierre de la historia.</p>'}</div>
  </div>`;
}

function characterTemplate(item) {
  const relatedEvents = events.filter((event) => event.participants.includes(item.id));
  return `${sourceBadge(item.status)} ${partBadge(item.part || 'part1')}<p class="detail-panel__role">${item.role}</p><p class="detail-panel__lead">${item.summary}</p>
    <div class="faction-pills">${item.factions.map((id) => entityButton('faction', id, getEntityName('faction', id))).join('')}</div>
    ${definitionGroups([['Motivación', [item.motivation]], ['Recorrido en la película', [item.arc]], ['Clave para entenderlo', [item.keyFact]]])}
    <section class="detail-group"><h3>Apariciones en la cronología</h3>${links(relatedEvents.map((event) => event.id), 'event')}</section>
    <section class="detail-group"><h3>Conceptos relacionados</h3>${links(item.concepts, 'concept')}</section>`;
}

function factionTemplate(item) {
  const members = characters.filter((character) => character.factions.includes(item.id));
  return `${sourceBadge(item.status)} ${partBadge(item.part || 'part1')}<p class="detail-panel__role">Territorio o base: ${item.home}</p><p class="detail-panel__lead">${item.description}</p>
    ${definitionGroups([['Objetivos', item.goals], ['Métodos', item.methods], ['Recursos de poder', item.resources], ['Relación con la especia', [item.spice]]])}
    <section class="detail-group"><h3>Personajes vinculados</h3>${links(members.map((member) => member.id), 'character')}</section>
    <section class="detail-group"><h3>Conceptos relacionados</h3>${links(item.concepts, 'concept')}</section>`;
}

function eventTemplate(item) {
  const stage = stages.find((entry) => entry.id === item.stage);
  const location = locationMap.get(item.location);
  return `${sourceBadge(item.status)} ${partBadge(item.part || 'part1')}<p class="detail-panel__role">Hito ${String(item.order).padStart(2, '0')} · ${stage?.label || ''}</p><p class="detail-panel__lead">${item.summary}</p>
    <div class="detail-prose"><p>${item.detail}</p></div>
    <section class="detail-group"><h3>Lugar</h3>${location ? links([location.id], 'location') : ''}</section>
    <section class="detail-group"><h3>Participantes</h3>${links(item.participants, 'character')}</section>
    ${eventMiniGraph(item)}
    ${definitionGroups([['Por qué es importante', [item.why]], ['Consecuencias', item.consequences]])}
    <section class="detail-group"><h3>Conceptos para profundizar</h3>${links(item.concepts, 'concept')}</section>`;
}

function conceptTemplate(item) {
  return `${sourceBadge(item.status)} ${partBadge(item.part || 'part1')}<p class="detail-panel__role">${item.subtitle}</p><p class="detail-panel__lead">${item.summary}</p>
    <div class="detail-prose">${paragraphList(item.explanation)}</div>
    ${definitionGroups([['Por qué importa', [item.importance]], ['Cómo lo presenta la película', [item.inFilm]]])}
    <section class="detail-group"><h3>Conexiones conceptuales</h3>${links(item.related, 'concept')}</section>
    <section class="detail-group"><h3>Dónde aparece</h3>${links(item.events, 'event')}</section>`;
}

function chapterTemplate(item) {
  return `${sourceBadge('film')} ${partBadge(item.part || 'part1')}<p class="detail-panel__role">Capítulo ${item.number} · ${item.subtitle}</p><p class="detail-panel__lead">${item.intro}</p><div class="detail-prose">${paragraphList(item.paragraphs)}</div>
    <button class="button button--primary" data-goto-section="historia" data-anchor="chapter-${item.id}">Leer en el recorrido narrativo ${icon('arrow')}</button>
    <section class="detail-group"><h3>Acontecimientos del capítulo</h3>${links(item.events, 'event')}</section>`;
}

function locationTemplate(item) {
  const relatedEvents = events.filter((event) => event.location === item.id);
  return `${sourceBadge(item.status)} ${partBadge(item.part || 'part1')}<p class="detail-panel__role">${item.type === 'planeta' ? 'Mundo del universo' : 'Lugar de Arrakis'}</p><p class="detail-panel__lead">${item.summary}</p><div class="detail-prose"><p>${item.detail}</p></div>
    ${item.image ? `<img class="detail-panel__image" src="${item.image}" alt="Ilustración original de ${item.name}" />` : ''}
    ${relatedEvents.length ? `<section class="detail-group"><h3>Acontecimientos situados aquí</h3>${links(relatedEvents.map((event) => event.id), 'event')}</section>` : '<p class="notice">La posición en el mapa es narrativa y orientativa, no una ubicación geográfica oficial.</p>'}`;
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
    open(type, id) {
      const item = getEntity(type, id);
      if (!item) return;
      current = { type, id };
      kicker.textContent = `${entityTypes[type].label} · ${partLabel(item)}`;
      title.textContent = item.name || item.title;
      content.innerHTML = templates[type](item);
      content.scrollTop = 0;
      if (!dialog.open) dialog.showModal();
      else dialog.querySelector('.entity-dialog__body').scrollTo({ top: 0, behavior: 'instant' });
    },
    close() { if (dialog.open) dialog.close(); },
    get current() { return current; },
  };
}
