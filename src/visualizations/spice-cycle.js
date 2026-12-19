const steps = [
  { id: 'origin', number: '01', title: 'Un único origen', subtitle: 'Arrakis', icon: '✦', text: 'El melange solo se obtiene en Arrakis. Esa exclusividad concentra en un planeta desértico una dependencia que afecta a todo el Imperio.', link: 'spice', linkType: 'concept' },
  { id: 'extraction', number: '02', title: 'Extracción', subtitle: 'Cosechadoras', icon: '▦', text: 'Las cosechadoras recogen la especia en campo abierto. Sus vibraciones atraen a los gusanos y los cargueros deben retirarlas antes de que lleguen.', link: 'spice-rescue', linkType: 'event' },
  { id: 'travel', number: '03', title: 'Viaje interestelar', subtitle: 'Dependencia', icon: '↗', text: 'La película define la especia como esencial para viajar entre mundos. Por eso interrumpir su suministro tendría consecuencias mucho más allá de Arrakis.', link: 'spice', linkType: 'concept' },
  { id: 'wealth', number: '04', title: 'Riqueza y poder', subtitle: 'Grandes Casas', icon: '△', text: 'La administración de Arrakis proporciona enormes ingresos. También exige producción continuada, equipos funcionales y control sobre un territorio hostil.', link: 'atreides', linkType: 'faction' },
  { id: 'conflict', number: '05', title: 'Conflicto', subtitle: 'El ciclo se repite', icon: '⟳', text: 'El valor de la especia provoca la lucha por su administración. Cambia el gobernante, pero la presión por extraer permanece: por eso el diagrama vuelve a Arrakis.', link: 'imperial-decree', linkType: 'event' },
];

export function createSpiceCycle(container) {
  let active = 0;
  container.innerHTML = `<div class="spice-cycle__steps" role="tablist" aria-label="Etapas del sistema de la especia">${steps.map((step, index) => `
    <button class="spice-cycle__step ${index === 0 ? 'is-active' : ''}" role="tab" aria-selected="${index === 0}" data-step="${index}">
      <span class="spice-cycle__step-number">${step.number}</span><span class="spice-cycle__step-icon" aria-hidden="true">${step.icon}</span><strong>${step.title}</strong><small>${step.subtitle}</small>
    </button>${index < steps.length - 1 ? '<span class="spice-cycle__arrow" aria-hidden="true">→</span>' : '<span class="spice-cycle__return" aria-hidden="true">↩</span>'}`).join('')}</div>
    <div class="spice-cycle__detail" role="tabpanel" aria-live="polite"></div>`;
  const detail = container.querySelector('.spice-cycle__detail');
  function update(index) {
    active = index;
    const step = steps[index];
    container.querySelectorAll('[data-step]').forEach((button, buttonIndex) => {
      button.classList.toggle('is-active', buttonIndex === index);
      button.setAttribute('aria-selected', String(buttonIndex === index));
      button.tabIndex = buttonIndex === index ? 0 : -1;
    });
    detail.innerHTML = `<span class="spice-cycle__detail-index">${step.number} / 05</span><div><h4>${step.title}</h4><p>${step.text}</p></div><button class="entity-link" data-entity-type="${step.linkType}" data-entity-id="${step.link}">Explorar este eslabón <span aria-hidden="true">→</span></button>`;
  }
  const clickHandler = (event) => {
    const button = event.target.closest('[data-step]');
    if (button) update(Number(button.dataset.step));
  };
  const keyHandler = (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    update((active + (event.key === 'ArrowRight' ? 1 : -1) + steps.length) % steps.length);
    container.querySelector(`[data-step="${active}"]`).focus();
  };
  container.addEventListener('click', clickHandler);
  container.addEventListener('keydown', keyHandler);
  update(0);
  return { destroy() { container.removeEventListener('click', clickHandler); container.removeEventListener('keydown', keyHandler); container.innerHTML = ''; } };
}
