import * as d3 from 'd3';
import { factionRelationships, factions, relationTypes } from '../data/index.js';

const desktopPositions = {
  corrino: [500, 90], atreides: [190, 295], harkonnen: [810, 295], fremen: [335, 500], 'bene-gesserit': [665, 500],
};
const mobilePositions = {
  corrino: [300, 90], atreides: [150, 300], harkonnen: [450, 300], fremen: [150, 520], 'bene-gesserit': [450, 520],
};
const defaultReadout = 'Explora las conexiones de cada facción y abre su ficha para conocer su papel.';

export function createPoliticalSystem(container, { onSelect }) {
  const mobile = window.matchMedia('(max-width: 640px)');
  const readout = d3.select(container.parentElement).select('.diagram-readout');

  function build() {
    container.innerHTML = '';
    readout.html(`<span>${defaultReadout}</span>`);
    const compact = mobile.matches;
    const positions = compact ? mobilePositions : desktopPositions;
    const width = compact ? 600 : 1000;
    const height = compact ? 660 : 610;
    const svg = d3.select(container).append('svg')
      .attr('viewBox', `0 0 ${width} ${height}`)
      .attr('class', 'political-map')
      .attr('role', 'group')
      .attr('aria-label', 'Diagrama de relaciones políticas entre las cinco facciones');
    const defs = svg.append('defs');
    defs.append('filter').attr('id', 'political-glow').append('feGaussianBlur').attr('stdDeviation', 5).attr('result', 'blur');
    const links = factionRelationships.map((link) => ({ ...link, sourcePos: positions[link.source], targetPos: positions[link.target] }));
    const linkSelection = svg.append('g').attr('aria-hidden', 'true').selectAll('path').data(links).join('path')
      .attr('class', (d) => `political-link political-link--${d.type}`)
      .attr('d', (d) => {
        const [x1, y1] = d.sourcePos;
        const [x2, y2] = d.targetPos;
        const curve = (y1 + y2) / 2 - 25;
        return `M${x1},${y1} Q${(x1 + x2) / 2},${curve} ${x2},${y2}`;
      })
      .attr('stroke', (d) => relationTypes[d.type]?.color || '#887765');
    const nodeSelection = svg.append('g').selectAll('g').data(factions).join('g')
      .attr('transform', (d) => `translate(${positions[d.id][0]},${positions[d.id][1]})`)
      .attr('class', 'political-node')
      .attr('role', 'button')
      .attr('tabindex', 0)
      .attr('aria-label', (d) => `Abrir ficha de ${d.name}`)
      .on('click', (_, d) => onSelect('faction', d.id))
      .on('keydown', (event, d) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onSelect('faction', d.id); } })
      .on('pointerenter', (_, d) => {
        nodeSelection.classed('is-muted', (node) => node.id !== d.id && !factionRelationships.some((link) => (link.source === d.id && link.target === node.id) || (link.target === d.id && link.source === node.id)));
        linkSelection.classed('is-muted', (link) => link.source !== d.id && link.target !== d.id).classed('is-highlighted', (link) => link.source === d.id || link.target === d.id);
        readout.html(`<strong>${d.name}</strong><span>${d.tagline}</span>`);
      })
      .on('pointerleave', () => {
        nodeSelection.classed('is-muted', false);
        linkSelection.classed('is-muted', false).classed('is-highlighted', false);
        readout.html(`<span>${defaultReadout}</span>`);
      });
    nodeSelection.append('circle').attr('r', 53).attr('class', 'political-node__halo').attr('stroke', (d) => d.color);
    nodeSelection.append('circle').attr('r', 40).attr('class', 'political-node__core').attr('stroke', (d) => d.color);
    nodeSelection.append('text').attr('class', 'political-node__mark').attr('text-anchor', 'middle').attr('dy', 6).text((d) => d.mark);
    nodeSelection.append('text').attr('class', 'political-node__label').attr('text-anchor', 'middle').attr('y', 78).text((d) => d.name);
    nodeSelection.append('text').attr('class', 'political-node__home').attr('text-anchor', 'middle').attr('y', 98).text((d) => d.id === 'bene-gesserit' ? 'Hermandad imperial' : d.home);

    const list = document.createElement('ul');
    list.className = 'sr-only';
    list.innerHTML = factionRelationships.map((link) => `<li>${factions.find((f) => f.id === link.source).name} y ${factions.find((f) => f.id === link.target).name}: ${link.label}</li>`).join('');
    container.append(list);
  }

  build();
  mobile.addEventListener('change', build);
  return { destroy() { mobile.removeEventListener('change', build); container.innerHTML = ''; } };
}
