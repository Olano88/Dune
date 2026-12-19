import { characters } from './characters.js';
import { chapters } from './chapters.js';
import { concepts } from './concepts.js';
import { events } from './events.js';
import { factions } from './factions.js';
import { locations } from './locations.js';
import { paulJourney, visionCases } from './paul-journey.js';
import { factionRelationships, relationships } from './relationships.js';
import { relationTypes, sections, sourceTypes, stages, films, partOptions } from './meta.js';

export { characters, chapters, concepts, events, factions, locations, paulJourney, visionCases, factionRelationships, relationships, relationTypes, sections, sourceTypes, stages, films, partOptions };

export const byId = (items) => new Map(items.map((item) => [item.id, item]));
export const characterMap = byId(characters);
export const factionMap = byId(factions);
export const eventMap = byId(events);
export const conceptMap = byId(concepts);
export const chapterMap = byId(chapters);
export const locationMap = byId(locations);

export const entityTypes = {
  character: { label: 'Personaje', section: 'facciones', map: characterMap },
  faction: { label: 'Facción', section: 'facciones', map: factionMap },
  event: { label: 'Acontecimiento', section: 'cronologia', map: eventMap },
  concept: { label: 'Concepto', section: 'conceptos', map: conceptMap },
  chapter: { label: 'Capítulo', section: 'historia', map: chapterMap },
  location: { label: 'Lugar', section: 'universo', map: locationMap },
};

export function getEntity(type, id) {
  return entityTypes[type]?.map.get(id);
}

export function getEntityName(type, id) {
  const entity = getEntity(type, id);
  return entity?.name || entity?.title || id;
}

export function normalizePart(value) {
  return ['all', 'part1', 'part2'].includes(value) ? value : 'all';
}

export function itemParts(item) {
  if (!item) return ['part1'];
  if (Array.isArray(item.parts) && item.parts.length) return item.parts;
  if (item.part) return [item.part];
  return ['part1'];
}

export function matchesPart(item, part = 'all') {
  const selected = normalizePart(part);
  if (selected === 'all') return true;
  return itemParts(item).includes(selected);
}

export function partLabel(item) {
  const parts = itemParts(item);
  if (parts.includes('part1') && parts.includes('part2')) return 'Parte Uno y Dos';
  return parts.includes('part2') ? 'Parte Dos (2024)' : 'Parte Uno (2021)';
}

export function filterByPart(items, part = 'all') {
  return items.filter((item) => matchesPart(item, part));
}

export const searchItems = [
  ...characters.map((item) => ({ ...item, type: 'character', title: item.name, text: `${item.role} ${item.summary} ${item.motivation}` })),
  ...factions.map((item) => ({ ...item, type: 'faction', title: item.name, text: `${item.summary} ${item.goals.join(' ')}` })),
  ...events.map((item) => ({ ...item, type: 'event', title: item.title, text: `${item.kicker} ${item.summary} ${item.why}` })),
  ...concepts.map((item) => ({ ...item, type: 'concept', title: item.title, text: `${item.subtitle} ${item.summary} ${item.explanation.join(' ')}` })),
  ...chapters.map((item) => ({ ...item, type: 'chapter', title: item.title, summary: item.intro, text: `${item.subtitle} ${item.intro} ${item.paragraphs.join(' ')}` })),
  ...locations.map((item) => ({ ...item, type: 'location', title: item.name, text: `${item.summary} ${item.detail}` })),
];

export function searchEntities(query, limit = 12, part = 'all') {
  const normalize = (value) => value.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const terms = normalize(query.trim()).split(/\s+/).filter(Boolean);
  const pool = filterByPart(searchItems, part);
  if (!terms.length) return pool.filter((item) => ['paul', 'atreides', 'spice', 'atreides-fall', 'lisan-al-gaib', 'sandworms', 'muad-dib', 'water-of-life'].includes(item.id)).slice(0, limit);
  return pool
    .map((item) => {
      const title = normalize(item.title);
      const haystack = normalize(`${item.title} ${item.text}`);
      if (!terms.every((term) => haystack.includes(term))) return null;
      const score = terms.reduce((total, term) => total + (title.startsWith(term) ? 5 : title.includes(term) ? 3 : 1), 0);
      return { item, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ item }) => item);
}

export function directConsequences(eventId, part = 'all') {
  return filterByPart(events, part).filter((event) => event.causes.includes(eventId));
}

export function causalRelatives(eventId, part = 'all') {
  const visible = new Set(filterByPart(events, part).map((event) => event.id));
  const ancestors = new Set();
  const descendants = new Set();
  const walkBack = (id) => {
    const event = eventMap.get(id);
    event?.causes.forEach((cause) => {
      if (!visible.has(cause) || ancestors.has(cause)) return;
      ancestors.add(cause);
      walkBack(cause);
    });
  };
  const walkForward = (id) => {
    directConsequences(id, part).forEach((event) => {
      if (descendants.has(event.id)) return;
      descendants.add(event.id);
      walkForward(event.id);
    });
  };
  walkBack(eventId);
  walkForward(eventId);
  return { ancestors, descendants };
}
