import * as d3 from 'd3';
import { concepts } from '../data/index.js';

const desktopPositions = {
  spice: [500, 310], visions: [500, 75], 'bene-gesserit': [175, 170], 'kwisatz-haderach': [225, 440], 'lisan-al-gaib': [755, 150], fremen: [815, 355], ecology: [655, 535], sandworms: [350, 555],
};
const mobilePositions = {
  spice: [300, 420], visions: [300, 90], 'bene-gesserit': [135, 220], 'kwisatz-haderach': [135, 570], 'lisan-al-gaib': [465, 220], fremen: [465, 570], ecology: [465, 780], sandworms: [135, 780],
};
const groups = {
  all: Object.keys(desktopPositions),
  power: ['spice', 'bene-gesserit', 'kwisatz-haderach', 'lisan-al-gaib'],
  prophecy: ['bene-gesserit', 'kwisatz-haderach', 'visions', 'lisan-al-gaib', 'fremen'],
  arrakis: ['spice', 'visions', 'lisan-al-gaib', 'fremen', 'ecology', 'sandworms'],
};

export function createConceptMap(container, { onSelect }) {
  const featured = concepts.filter((concept) => concept.featured);
  const links = featured.flatMap((concept) => concept.related.filter((id) => desktopPositions[id]).map((target) => ({ source: concept.id, target }))).filter((link, index, array) => array.findIndex((other) => (other.source === link.target && other.target === link.source) || (other.source === link.source && other.target === link.target)) === index);
  const mobile = window.matchMedia('(max-width: 640px)');
  let activeGroup = 'all';
  let node;
  let link;
  container.innerHTML = `<div class="concept-map__controls" role="group" aria-label="Filtrar mapa conceptual"><button class="is-active" data-concept-group="all" aria-pressed="true">Todo el mapa</button><button data-concept-group="power" aria-pressed="false">Poder</button><button data-concept-group="prophecy" aria-pressed="false">Profecía</button><button data-concept-group="arrakis" aria-pressed="false">Arrakis</button></div><div class="concept-map__canvas"></div><div class="concept-map__readout" aria-live="polite">Selecciona un concepto para abrir su explicación completa.</div>`;

  function applyFilter() {
    if (!node || !link) return;
    node.classed('is-filtered', (d) => !groups[activeGroup].includes(d.id));
    link.classed('is-filtered', (d) => !(groups[activeGroup].includes(d.source) && groups[activeGroup].includes(d.target)));
  }

  function build() {
    const compact = mobile.matches;
    const positions = compact ? mobilePositions : desktopPositions;
    const canvas = container.querySelector('.concept-map__canvas');
    canvas.innerHTML = '';
    container.querySelector('.concept-map__readout').textContent = 'Selecciona un concepto para abrir su explicación completa.';
    const svg = d3.select(canvas).append('svg')
      .attr('viewBox', compact ? '0 0 600 900' : '0 0 1000 640')
      .attr('role', 'group')
      .attr('aria-label', 'Mapa conceptual interactivo');
    link = svg.append('g').selectAll('line').data(links).join('line')
      .attr('x1', (d) => positions[d.source][0]).attr('y1', (d) => positions[d.source][1])
      .attr('x2', (d) => positions[d.target][0]).attr('y2', (d) => positions[d.target][1])
      .attr('class', 'concept-link');
    node = svg.append('g').selectAll('g').data(featured).join('g')
      .attr('transform', (d) => `translate(${positions[d.id][0]},${positions[d.id][1]})`)
      .attr('class', 'concept-node').attr('role', 'button').attr('tabindex', 0)
      .attr('aria-label', (d) => `Abrir concepto ${d.title}`)
      .on('click', (_, d) => onSelect('concept', d.id))
      .on('keydown', (event, d) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onSelect('concept', d.id); } })
      .on('pointerenter', (_, d) => {
        const related = new Set([d.id, ...d.related]);
        node.classed('is-muted', (item) => !related.has(item.id));
        link.classed('is-muted', (item) => item.source !== d.id && item.target !== d.id).classed('is-active', (item) => item.source === d.id || item.target === d.id);
        container.querySelector('.concept-map__readout').innerHTML = `<strong>${d.title}</strong> · ${d.subtitle}`;
      }).on('pointerleave', () => {
        node.classed('is-muted', false);
        link.classed('is-muted', false).classed('is-active', false);
        container.querySelector('.concept-map__readout').textContent = 'Selecciona un concepto para abrir su explicación completa.';
      });
    node.append('circle').attr('r', (d) => d.id === 'spice' ? (compact ? 68 : 58) : (compact ? 54 : 45)).attr('class', 'concept-node__halo');
    node.append('circle').attr('r', (d) => d.id === 'spice' ? (compact ? 50 : 44) : (compact ? 40 : 33)).attr('class', 'concept-node__body');
    node.append('text').attr('class', 'concept-node__icon').attr('text-anchor', 'middle').attr('dy', 8).text((d) => d.icon);
    node.append('text').attr('class', 'concept-node__label').attr('text-anchor', 'middle').attr('y', (d) => d.id === 'spice' ? (compact ? 96 : 82) : (compact ? 80 : 68)).text((d) => d.title.replace(' · melange', ''));
    applyFilter();
  }

  const clickHandler = (event) => {
    const button = event.target.closest('[data-concept-group]');
    if (!button) return;
    activeGroup = button.dataset.conceptGroup;
    container.querySelectorAll('[data-concept-group]').forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    applyFilter();
  };
  container.addEventListener('click', clickHandler);
  build();
  mobile.addEventListener('change', build);
  return { destroy() { container.removeEventListener('click', clickHandler); mobile.removeEventListener('change', build); container.innerHTML = ''; } };
}
