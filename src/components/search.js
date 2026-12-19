import { entityTypes, searchEntities, partLabel } from '../data/index.js';
import { escapeHTML, icon } from '../utils/dom.js';

export function createSearch(dialog, { onSelect, getPart = () => 'all' }) {
  const input = dialog.querySelector('input');
  const results = dialog.querySelector('.search-dialog__results');
  const count = dialog.querySelector('.search-dialog__count');
  let activeIndex = -1;
  let currentResults = [];

  function render(query = '') {
    const part = getPart();
    currentResults = searchEntities(query, 12, part);
    activeIndex = currentResults.length ? 0 : -1;
    const scope = part === 'all' ? 'Ambas películas' : part === 'part2' ? 'Parte Dos' : 'Parte Uno';
    count.textContent = query ? `${currentResults.length} resultados · ${scope}` : `Puntos de partida sugeridos · ${scope}`;
    results.innerHTML = currentResults.length ? currentResults.map((item, index) => `
      <button type="button" class="search-result ${index === activeIndex ? 'is-active' : ''}" data-search-index="${index}" role="option" aria-selected="${index === activeIndex}">
        <span class="search-result__type">${entityTypes[item.type].label}<small>${partLabel(item)}</small></span>
        <span class="search-result__main"><strong>${item.title}</strong><small>${item.summary}</small></span>
        ${icon('arrow')}
      </button>`).join('') : `<div class="search-empty"><span aria-hidden="true">◎</span><p>No hay coincidencias para “${escapeHTML(query)}”.</p><small>Prueba con Paul, especia, Fremen, Muad’Dib o Agua de la Vida.</small></div>`;
  }

  function select(index) {
    const item = currentResults[index];
    if (!item) return;
    dialog.close();
    onSelect(item.type, item.id);
  }

  input.addEventListener('input', () => render(input.value));
  results.addEventListener('click', (event) => {
    const button = event.target.closest('[data-search-index]');
    if (button) select(Number(button.dataset.searchIndex));
  });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!currentResults.length) return;
      activeIndex = (activeIndex + (event.key === 'ArrowDown' ? 1 : -1) + currentResults.length) % currentResults.length;
      results.querySelectorAll('.search-result').forEach((button, index) => {
        button.classList.toggle('is-active', index === activeIndex);
        button.setAttribute('aria-selected', String(index === activeIndex));
      });
      results.querySelector('.is-active')?.scrollIntoView({ block: 'nearest' });
    }
    if (event.key === 'Enter') { event.preventDefault(); select(activeIndex); }
  });
  dialog.addEventListener('close', () => { input.value = ''; render(); });

  return {
    open() { render(); dialog.showModal(); requestAnimationFrame(() => input.focus()); },
  };
}
