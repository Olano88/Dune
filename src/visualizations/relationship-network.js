import * as d3 from 'd3';
import { characters, factionRelationships, factions, relationships, relationTypes, filterByPart } from '../data/index.js';

export function createRelationshipNetwork(container, { onSelect, part = 'all' }) {
  let activeFaction = 'all';
  let activeRelation = 'all';
  let simulation;
  let zoom;
  let svg;
  let viewport;
  let currentNodes = [];
  let currentLinks = [];

  container.innerHTML = `<div class="network-canvas"><div class="network-tooltip" role="status" aria-live="polite"></div></div>`;
  const canvas = container.querySelector('.network-canvas');
  const tooltip = container.querySelector('.network-tooltip');
  const mobile = window.matchMedia('(max-width: 640px)');
  let width = 1200;
  let height = 760;

  function key(type, id) { return `${type}:${id}`; }
  function nodeData(d) { return d.data; }

  function build() {
    simulation?.stop();
    canvas.querySelector('svg')?.remove();
    tooltip.classList.remove('is-visible');
    const compact = mobile.matches;
    width = compact ? 520 : 1200;
    height = compact ? 850 : 760;
    const baseCharacters = filterByPart(characters, part);
    const baseFactions = filterByPart(factions, part);
    const visibleCharacters = baseCharacters.filter((character) => activeFaction === 'all' || character.factions.includes(activeFaction));
    const factionNodes = baseFactions.map((data) => ({ id: key('faction', data.id), type: 'faction', data, radius: compact ? 46 : 43, x: width / 2, y: height / 2 }));
    const characterNodes = visibleCharacters.map((data, index) => ({ id: key('character', data.id), type: 'character', data, radius: compact ? 28 : 24, x: width / 2 + Math.cos(index) * (compact ? 130 : 180), y: height / 2 + Math.sin(index) * (compact ? 130 : 180) }));
    currentNodes = [...factionNodes, ...characterNodes];
    const nodeIds = new Set(currentNodes.map((node) => node.id));
    const membershipLinks = visibleCharacters.flatMap((character) => character.factions.map((faction) => ({
      id: `member-${character.id}-${faction}`, source: key('faction', faction), target: key('character', character.id), type: 'pertenencia', label: `${character.name} · vínculo con ${factions.find((item) => item.id === faction).name}`, membership: true,
    })));
    const characterLinks = relationships.filter((link) => activeRelation === 'all' || link.type === activeRelation).map((link, index) => ({
      ...link, id: `character-link-${index}`, source: key('character', link.source), target: key('character', link.target),
    }));
    const factionLinks = factionRelationships.filter((link) => activeRelation === 'all' || link.type === activeRelation).map((link, index) => ({
      ...link, id: `faction-link-${index}`, source: key('faction', link.source), target: key('faction', link.target),
    }));
    currentLinks = [...membershipLinks, ...characterLinks, ...factionLinks].filter((link) => nodeIds.has(link.source) && nodeIds.has(link.target));

    svg = d3.select(canvas).append('svg').attr('viewBox', `0 0 ${width} ${height}`).attr('class', 'relationship-network').attr('role', 'group').attr('aria-label', 'Red interactiva de facciones y personajes');
    viewport = svg.append('g');
    zoom = d3.zoom().scaleExtent([0.45, 2.6]).on('zoom', (event) => viewport.attr('transform', event.transform));
    svg.call(zoom).on('dblclick.zoom', null);
    const link = viewport.append('g').attr('aria-hidden', 'true').selectAll('line').data(currentLinks).join('line')
      .attr('class', (d) => `network-link network-link--${d.type} ${d.membership ? 'network-link--membership' : ''}`)
      .attr('stroke', (d) => relationTypes[d.type]?.color || '#766b5f');
    const node = viewport.append('g').selectAll('g').data(currentNodes, (d) => d.id).join('g')
      .attr('class', (d) => `network-node network-node--${d.type}`)
      .attr('role', 'button').attr('tabindex', 0)
      .attr('aria-label', (d) => `${d.type === 'faction' ? 'Facción' : 'Personaje'}: ${d.data.name}. Abrir ficha.`)
      .on('click', (event, d) => { if (!event.defaultPrevented) onSelect(d.type, d.data.id); })
      .on('keydown', (event, d) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onSelect(d.type, d.data.id); } })
      .on('pointerenter focus', (event, d) => {
        const neighbors = new Set([d.id]);
        link.classed('is-highlighted', (l) => {
          const source = typeof l.source === 'object' ? l.source.id : l.source;
          const target = typeof l.target === 'object' ? l.target.id : l.target;
          const connected = source === d.id || target === d.id;
          if (connected) { neighbors.add(source); neighbors.add(target); }
          return connected;
        }).classed('is-muted', (l) => {
          const source = typeof l.source === 'object' ? l.source.id : l.source;
          const target = typeof l.target === 'object' ? l.target.id : l.target;
          return source !== d.id && target !== d.id;
        });
        node.classed('is-muted', (n) => !neighbors.has(n.id)).classed('is-highlighted', (n) => n.id === d.id);
        const related = currentLinks.filter((l) => {
          const source = typeof l.source === 'object' ? l.source.id : l.source;
          const target = typeof l.target === 'object' ? l.target.id : l.target;
          return source === d.id || target === d.id;
        }).slice(0, 3);
        tooltip.innerHTML = `<strong>${d.data.name}</strong><span>${d.type === 'character' ? d.data.role : d.data.tagline}</span>${related.length ? `<small>${related.map((item) => item.label).join(' · ')}</small>` : ''}`;
        tooltip.classList.add('is-visible');
      })
      .on('pointerleave blur', () => {
        link.classed('is-muted', false).classed('is-highlighted', false);
        node.classed('is-muted', false).classed('is-highlighted', false);
        tooltip.classList.remove('is-visible');
      });
    node.append('circle').attr('r', (d) => d.radius + 7).attr('class', 'network-node__ring').attr('stroke', (d) => d.type === 'faction' ? d.data.color : factions.find((f) => f.id === d.data.faction)?.color || '#b79970');
    node.append('circle').attr('r', (d) => d.radius).attr('class', 'network-node__body');
    node.append('text').attr('class', 'network-node__initials').attr('text-anchor', 'middle').attr('dy', (d) => d.type === 'faction' ? 6 : 4).text((d) => d.type === 'faction' ? d.data.mark : d.data.initials);
    node.append('text').attr('class', 'network-node__label').attr('text-anchor', 'middle').attr('y', (d) => d.radius + 23).text((d) => d.type === 'faction' ? d.data.name.replace('Casa ', '') : d.data.shortName);

    const drag = d3.drag().on('start', (event, d) => { if (!event.active) simulation.alphaTarget(0.2).restart(); d.fx = d.x; d.fy = d.y; })
      .on('drag', (event, d) => { d.fx = event.x; d.fy = event.y; })
      .on('end', (event, d) => { if (!event.active) simulation.alphaTarget(0); d.fx = null; d.fy = null; });
    node.call(drag);
    simulation = d3.forceSimulation(currentNodes)
      .force('link', d3.forceLink(currentLinks).id((d) => d.id).distance((d) => d.membership ? (compact ? 82 : 92) : (compact ? 135 : 165)).strength((d) => d.membership ? 0.7 : 0.22))
      .force('charge', d3.forceManyBody().strength((d) => d.type === 'faction' ? (compact ? -620 : -700) : (compact ? -270 : -240)))
      .force('collide', d3.forceCollide().radius((d) => d.radius + (compact ? 30 : 36)).iterations(2))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('x', d3.forceX(width / 2).strength(compact ? 0.055 : 0.035))
      .force('y', d3.forceY(height / 2).strength(0.06))
      .alpha(0.85).alphaDecay(0.035)
      .on('tick', () => {
        link.attr('x1', (d) => d.source.x).attr('y1', (d) => d.source.y).attr('x2', (d) => d.target.x).attr('y2', (d) => d.target.y);
        node.attr('transform', (d) => {
          const padding = d.radius + 14;
          return `translate(${Math.max(padding, Math.min(width - padding, d.x))},${Math.max(padding, Math.min(height - padding, d.y))})`;
        });
      });
    const accessibleList = container.closest('.network-frame')?.querySelector('.network-accessible-list');
    if (accessibleList) accessibleList.innerHTML = currentNodes.filter((nodeItem) => nodeItem.type === 'character').map((nodeItem) => `<li><button data-entity-type="character" data-entity-id="${nodeItem.data.id}">${nodeItem.data.name}</button>: ${nodeItem.data.role}</li>`).join('');
  }

  build();
  mobile.addEventListener('change', build);
  return {
    update({ faction = activeFaction, relation = activeRelation }) { activeFaction = faction; activeRelation = relation; build(); },
    zoomIn() { if (svg && zoom) svg.transition().duration(300).call(zoom.scaleBy, 1.3); },
    zoomOut() { if (svg && zoom) svg.transition().duration(300).call(zoom.scaleBy, 0.77); },
    reset() { if (svg && zoom) svg.transition().duration(400).call(zoom.transform, d3.zoomIdentity); },
    destroy() { simulation?.stop(); mobile.removeEventListener('change', build); container.innerHTML = ''; },
  };
}
