import * as d3 from 'd3';
import { events, getEntityName, stages, filterByPart, directConsequences } from '../data/index.js';

function splitTitle(title) {
  const words = title.split(' ');
  const lines = [''];
  words.forEach((word) => {
    const current = lines[lines.length - 1];
    if (current.length + word.length > 17 && lines.length < 2) lines.push(word);
    else lines[lines.length - 1] = `${current} ${word}`.trim();
  });
  if (lines.join(' ').length < title.length) lines[1] = `${lines[1].replace(/…$/, '')}…`;
  return lines;
}

export function createCauseGraph(container, { part = 'all' } = {}) {
  const visibleEvents = filterByPart(events, part);
  const visibleStages = filterByPart(stages, part);
  let selectedId = visibleEvents.some((e) => e.id === 'atreides-fall') ? 'atreides-fall' : (visibleEvents[0]?.id || events[0].id);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const width = Math.max(1200, 120 + visibleEvents.length * 142);
  const height = 110 + visibleStages.length * 88;
  const x = (event) => 120 + visibleEvents.findIndex((item) => item.id === event.id) * 142;
  const y = (event) => 70 + Math.max(0, visibleStages.findIndex((stage) => stage.id === event.stage)) * 88;
  container.innerHTML = `<div class="cause-graph__controls"><label>Centrar en<select>${visibleEvents.map((event) => `<option value="${event.id}" ${event.id === selectedId ? 'selected' : ''}>${String(event.order).padStart(2, '0')} · ${event.title}</option>`).join('')}</select></label><button class="button button--ghost" data-scroll-selected>Localizar</button><button class="button button--primary" data-open-selected>Abrir hito</button></div><p class="diagram-scroll-hint">↔ Desliza para ver la cadena completa</p><div class="cause-graph__scroll" tabindex="0" aria-label="Grafo causal horizontal"><div class="cause-graph__svg"></div></div><div class="cause-graph__readout" aria-live="polite"></div>`;
  const svgContainer = container.querySelector('.cause-graph__svg');
  const svg = d3.select(svgContainer).append('svg').attr('viewBox', `0 0 ${width} ${height}`).attr('width', width).attr('height', height).attr('role', 'group').attr('aria-label', 'Grafo de causas y consecuencias');
  const linksData = visibleEvents.flatMap((event) => event.causes.filter((cause) => visibleEvents.some((e) => e.id === cause)).map((cause) => ({ source: cause, target: event.id })));
  svg.append('g').selectAll('text').data(visibleStages).join('text').attr('x', 22).attr('y', (_, index) => 76 + index * 88).attr('class', 'cause-stage-label').text((stage) => stage.short.toUpperCase());
  svg.append('g').selectAll('line').data(visibleStages).join('line').attr('x1', 18).attr('x2', width - 30).attr('y1', (_, index) => 70 + index * 88).attr('y2', (_, index) => 70 + index * 88).attr('class', 'cause-stage-line');
  const link = svg.append('g').selectAll('path').data(linksData).join('path').attr('class', 'cause-link').attr('d', (d) => {
    const source = visibleEvents.find((event) => event.id === d.source);
    const target = visibleEvents.find((event) => event.id === d.target);
    const sx = x(source); const sy = y(source); const tx = x(target); const ty = y(target);
    return `M${sx},${sy} C${sx + Math.max(40, (tx - sx) * 0.45)},${sy} ${tx - Math.max(40, (tx - sx) * 0.45)},${ty} ${tx},${ty}`;
  });
  const node = svg.append('g').selectAll('g').data(visibleEvents).join('g').attr('transform', (event) => `translate(${x(event)},${y(event)})`).attr('class', 'cause-node').attr('role', 'button').attr('tabindex', 0).attr('aria-label', (event) => `Analizar ${event.title}`);
  node.append('circle').attr('r', 24).attr('class', 'cause-node__hit');
  node.append('circle').attr('r', 16).attr('class', 'cause-node__halo');
  node.append('circle').attr('r', 7).attr('class', 'cause-node__dot');
  node.append('text').attr('class', 'cause-node__number').attr('text-anchor', 'middle').attr('y', -28).text((event) => String(event.order).padStart(2, '0'));
  node.append('text').attr('class', 'cause-node__label').attr('text-anchor', 'middle').attr('y', 32).each(function (event) {
    const text = d3.select(this);
    splitTitle(event.title).forEach((line, index) => text.append('tspan').attr('x', 0).attr('dy', index === 0 ? 0 : 15).text(line));
  });
  function localRelatives(id) {
    const visibleIds = new Set(visibleEvents.map((event) => event.id));
    const ancestors = new Set();
    const descendants = new Set();
    const walkBack = (current) => {
      const event = visibleEvents.find((item) => item.id === current);
      event?.causes.forEach((cause) => { if (!visibleIds.has(cause) || ancestors.has(cause)) return; ancestors.add(cause); walkBack(cause); });
    };
    const walkForward = (current) => {
      visibleEvents.filter((event) => event.causes.includes(current)).forEach((event) => { if (descendants.has(event.id)) return; descendants.add(event.id); walkForward(event.id); });
    };
    walkBack(id); walkForward(id);
    return { ancestors, descendants };
  }
  function update(id, { scroll = false, immediate = false } = {}) {
    selectedId = visibleEvents.some((event) => event.id === id) ? id : (visibleEvents[0]?.id || selectedId);
    const selected = visibleEvents.find((event) => event.id === selectedId) || visibleEvents[0];
    if (!selected) return;
    const { ancestors, descendants } = localRelatives(selectedId);
    const active = new Set([selectedId, ...ancestors, ...descendants]);
    node.classed('is-selected', (event) => event.id === selectedId).classed('is-cause', (event) => ancestors.has(event.id)).classed('is-effect', (event) => descendants.has(event.id)).classed('is-muted', (event) => !active.has(event.id)).attr('aria-pressed', (event) => String(event.id === selectedId));
    link.classed('is-active', (d) => active.has(d.source) && active.has(d.target)).classed('is-muted', (d) => !(active.has(d.source) && active.has(d.target)));
    container.querySelector('select').value = selectedId;
    container.querySelector('.cause-graph__readout').innerHTML = `<div><span class="eyebrow">Acontecimiento ${String(selected.order).padStart(2, '0')}</span><h4>${selected.title}</h4><p>${selected.why}</p></div><dl><div><dt>${ancestors.size}</dt><dd>causas conectadas</dd></div><div><dt>${descendants.size}</dt><dd>consecuencias conectadas</dd></div></dl>`;
    if (scroll) {
      const target = container.querySelector('.cause-graph__scroll');
      const left = (x(selected) / width) * target.scrollWidth - target.clientWidth / 2;
      const max = target.scrollWidth - target.clientWidth;
      target.scrollTo({ left: Math.max(0, Math.min(max, left)), behavior: immediate || reducedMotion.matches ? 'auto' : 'smooth' });
    }
  }
  node.on('click', (_, event) => update(event.id)).on('keydown', (keyboardEvent, event) => {
    if (keyboardEvent.key === 'Enter' || keyboardEvent.key === ' ') { keyboardEvent.preventDefault(); update(event.id); }
    if (keyboardEvent.key === 'ArrowRight' || keyboardEvent.key === 'ArrowLeft') {
      keyboardEvent.preventDefault();
      const index = visibleEvents.findIndex((item) => item.id === event.id);
      const next = visibleEvents[Math.max(0, Math.min(visibleEvents.length - 1, index + (keyboardEvent.key === 'ArrowRight' ? 1 : -1)))];
      update(next.id, { scroll: true });
      node.filter((item) => item.id === next.id).node()?.focus();
    }
  });
  container.querySelector('select').addEventListener('change', (event) => update(event.target.value, { scroll: true }));
  container.querySelector('[data-scroll-selected]').addEventListener('click', () => update(selectedId, { scroll: true }));
  container.querySelector('[data-open-selected]').addEventListener('click', () => {
    const button = document.createElement('button');
    button.dataset.entityType = 'event'; button.dataset.entityId = selectedId;
    document.body.append(button); button.click(); button.remove();
  });
  update(selectedId);
  requestAnimationFrame(() => { if (container.isConnected) update(selectedId, { scroll: true, immediate: true }); });
  return { destroy() { container.innerHTML = ''; } };
}
