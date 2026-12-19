import { describe, expect, it } from 'vitest';
import { causalRelatives, chapters, characters, concepts, directConsequences, events, factionRelationships, factions, locations, paulJourney, relationTypes, relationships, searchEntities, stages, visionCases } from '../src/data/index.js';

const expectUniqueIds = (items) => {
  const ids = items.map((item) => item.id);
  expect(new Set(ids).size, `IDs duplicados: ${ids.filter((id, index) => ids.indexOf(id) !== index)}`).toBe(ids.length);
};
const characterIds = new Set(characters.map((item) => item.id));
const factionIds = new Set(factions.map((item) => item.id));
const eventIds = new Set(events.map((item) => item.id));
const conceptIds = new Set(concepts.map((item) => item.id));
const locationIds = new Set(locations.map((item) => item.id));
const stageIds = new Set(stages.map((item) => item.id));

describe('integridad del archivo de datos', () => {
  it('usa identificadores únicos en cada colección', () => {
    [characters, factions, events, concepts, chapters, locations, paulJourney, visionCases].forEach(expectUniqueIds);
  });

  it('mantiene las cantidades narrativas previstas', () => {
    expect(factions).toHaveLength(5);
    expect(characters.length).toBeGreaterThanOrEqual(17);
    expect(events.length).toBeGreaterThanOrEqual(20);
    expect(chapters.length).toBeGreaterThanOrEqual(8);
    expect(concepts.filter((item) => item.featured).length).toBeGreaterThanOrEqual(8);
    expect(paulJourney.length).toBeGreaterThanOrEqual(6);
  });

  it('valida todas las pertenencias y conceptos de personajes', () => {
    characters.forEach((character) => {
      expect(factionIds.has(character.faction), character.id).toBe(true);
      character.factions.forEach((id) => expect(factionIds.has(id), `${character.id} → ${id}`).toBe(true));
      character.concepts.forEach((id) => expect(conceptIds.has(id), `${character.id} → ${id}`).toBe(true));
    });
  });

  it('valida cronología, participantes, lugares y causas', () => {
    events.forEach((event, index) => {
      expect(event.order).toBe(index + 1);
      expect(stageIds.has(event.stage), event.id).toBe(true);
      expect(locationIds.has(event.location), event.id).toBe(true);
      event.participants.forEach((id) => expect(characterIds.has(id), `${event.id} → personaje ${id}`).toBe(true));
      event.concepts.forEach((id) => expect(conceptIds.has(id), `${event.id} → concepto ${id}`).toBe(true));
      event.causes.forEach((id) => {
        expect(eventIds.has(id), `${event.id} → causa ${id}`).toBe(true);
        expect(events.find((candidate) => candidate.id === id).order, `${event.id} no puede depender del futuro`).toBeLessThan(event.order);
      });
    });
  });

  it('valida las conexiones de capítulos y conceptos', () => {
    chapters.forEach((chapter) => {
      chapter.events.forEach((id) => expect(eventIds.has(id), `${chapter.id} → ${id}`).toBe(true));
      chapter.concepts.forEach((id) => expect(conceptIds.has(id), `${chapter.id} → ${id}`).toBe(true));
      chapter.flow.forEach((step) => expect(eventIds.has(step.event), `${chapter.id} → flujo ${step.event}`).toBe(true));
    });
    concepts.forEach((concept) => {
      concept.related.forEach((id) => expect(conceptIds.has(id), `${concept.id} → ${id}`).toBe(true));
      concept.events.forEach((id) => expect(eventIds.has(id), `${concept.id} → ${id}`).toBe(true));
    });
  });

  it('valida el grafo de relaciones y sus tipos', () => {
    relationships.forEach((relation) => {
      expect(characterIds.has(relation.source), relation.source).toBe(true);
      expect(characterIds.has(relation.target), relation.target).toBe(true);
      expect(relationTypes[relation.type], relation.type).toBeDefined();
    });
    factionRelationships.forEach((relation) => {
      expect(factionIds.has(relation.source), relation.source).toBe(true);
      expect(factionIds.has(relation.target), relation.target).toBe(true);
      expect(relationTypes[relation.type], relation.type).toBeDefined();
    });
  });

  it('conecta todas las etapas y visiones de Paul con eventos existentes', () => {
    paulJourney.forEach((stage) => expect(eventIds.has(stage.event), stage.id).toBe(true));
    expect(visionCases.map((item) => item.subject)).toContain('Jamis');
  });
});

describe('búsqueda y relaciones causales', () => {
  it('encuentra entidades sin depender de mayúsculas ni tildes', () => {
    expect(searchEntities('paul')[0].id).toBe('paul');
    expect(searchEntities('especia').some((item) => item.id === 'spice')).toBe(true);
    expect(searchEntities('profecia').some((item) => item.id === 'lisan-al-gaib')).toBe(true);
    expect(searchEntities('Jamis').some((item) => item.id === 'jamis')).toBe(true);
  });

  it('calcula consecuencias directas recíprocas', () => {
    events.forEach((event) => event.causes.forEach((cause) => {
      expect(directConsequences(cause).some((candidate) => candidate.id === event.id)).toBe(true);
    }));
  });

  it('separa antecedentes y descendientes de la caída Atreides', () => {
    const relatives = causalRelatives('atreides-fall');
    expect(relatives.ancestors.has('imperial-decree')).toBe(true);
    expect(relatives.ancestors.has('harkonnen-bargain')).toBe(true);
    expect(relatives.descendants.has('leto-last-blow')).toBe(true);
    expect(relatives.descendants.has('jamis-duel')).toBe(true);
  });
});
