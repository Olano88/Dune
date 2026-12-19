import { events, locations } from '../data/index.js';
import { entityButton } from '../utils/dom.js';

export function createArrakisMap(container) {
  const mapLocations = locations.filter((location) => location.type === 'arrakis');
  let activeId = 'arrakeen';
  container.innerHTML = `<div class="arrakis-map__canvas">
    <svg viewBox="0 0 1000 700" preserveAspectRatio="none" aria-hidden="true">
      <defs><radialGradient id="map-bg"><stop stop-color="#3a3025"/><stop offset="1" stop-color="#161512"/></radialGradient><filter id="map-noise"><feTurbulence baseFrequency=".018 .06" numOctaves="3"/><feColorMatrix values="1 0 0 0 0 0 .7 0 0 0 0 0 .4 0 0 0 0 .18 0"/></filter></defs>
      <rect width="1000" height="700" fill="url(#map-bg)"/><rect width="1000" height="700" filter="url(#map-noise)" opacity=".55"/>
      ${Array.from({ length: 16 }, (_, i) => `<path d="M-50 ${90 + i * 38} Q220 ${10 + i * 42} 440 ${100 + i * 34} T1050 ${55 + i * 39}" fill="none" stroke="#c4a06a" stroke-opacity="${0.05 + (i % 3) * 0.025}" stroke-width="1"/>`).join('')}
      <path d="M130 90 185 45 230 100 270 75 315 150 250 205 160 190Z" fill="#0c0e0e" opacity=".75"/><path d="m130 90 55-45 45 55 40-25 45 75" fill="none" stroke="#a68b66" stroke-opacity=".35"/>
      <g fill="#c9ae7c" opacity=".16" font-family="monospace" font-size="11"><text x="35" y="40">ARRAKIS / ESQUEMA NARRATIVO</text><text x="35" y="58">NO ES CARTOGRAFÍA OFICIAL</text><text x="855" y="650">N ↑</text><text x="780" y="675">ESCALA INDETERMINADA</text></g>
      <path d="M370 235Q510 260 665 300T820 435M250 470Q450 390 690 520" fill="none" stroke="#b99b6c" stroke-opacity=".17" stroke-dasharray="5 10"/>
    </svg>
    <div class="arrakis-map__markers">${mapLocations.map((location) => `<button class="map-marker ${location.id === activeId ? 'is-active' : ''}" style="--x:${location.x}%;--y:${location.y}%" data-location="${location.id}" aria-label="Ver ${location.name}" aria-pressed="${location.id === activeId}"><span class="map-marker__pulse"></span><span class="map-marker__dot"></span><span class="map-marker__label">${location.name}</span></button>`).join('')}</div>
  </div><div class="arrakis-map__detail" aria-live="polite"></div>`;
  const detail = container.querySelector('.arrakis-map__detail');
  function update(id) {
    activeId = id;
    const location = mapLocations.find((item) => item.id === id);
    const related = events.filter((event) => event.location === id);
    container.querySelectorAll('[data-location]').forEach((button) => {
      const selected = button.dataset.location === id;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    detail.innerHTML = `<p class="eyebrow">Localización seleccionada</p><h4>${location.name}</h4><p>${location.summary}</p><p class="muted">${location.detail}</p>${related.length ? `<div class="map-related"><span>Acontecimientos</span>${related.map((event) => entityButton('event', event.id, event.title)).join('')}</div>` : ''}${entityButton('location', id, 'Abrir ficha del lugar')}`;
  }
  const handler = (event) => { const button = event.target.closest('[data-location]'); if (button) update(button.dataset.location); };
  container.addEventListener('click', handler);
  update(activeId);
  return { destroy() { container.removeEventListener('click', handler); container.innerHTML = ''; } };
}
