import { paulJourney, visionCases } from '../data/index.js';
import { entityButton, icon, sectionHeading, sourceBadge } from '../utils/dom.js';

export function renderPaul(container) {
  container.innerHTML = `<div class="paul-page">
    <section class="paul-hero"><div class="paul-hero__image" role="img" aria-label="Un joven viajero frente a los Fremen bajo dos lunas"></div><div class="paul-hero__content page-shell"><p class="eyebrow">Archivo 06 · Paul Atreides</p><h1>No desea la guerra<br><em>que ve en su futuro.</em></h1><p>El recorrido de Paul no es una simple ascensión. Es el conflicto entre sus deseos, las capacidades que otros han cultivado en él y unas circunstancias que reducen sus opciones.</p><div class="intro-meta">${sourceBadge('film')}${sourceBadge('interpretation')}<span>6 etapas de transformación</span></div><button class="button button--primary" data-scroll-paul="journey">Iniciar el recorrido ${icon('arrow')}</button></div><span class="paul-hero__caption">REPRESENTACIÓN ARTÍSTICA ORIGINAL · EL CAMINO DE PAUL</span></section>

    <div class="page-shell">
      <section class="paul-journey section-space" id="paul-journey-section">
        ${sectionHeading('06.1', 'Recorrido interactivo', 'Seis umbrales, seis renuncias', 'Selecciona una etapa. La doble trayectoria separa lo que Paul quiere de las fuerzas que condicionan sus decisiones.')}
        <div class="journey-selector" role="tablist" aria-label="Etapas de la evolución de Paul" data-reveal>${paulJourney.map((stage, index) => `<button class="${index === 0 ? 'is-active' : ''}" data-paul-stage="${index}" role="tab" aria-selected="${index === 0}" aria-controls="journey-detail"><span>${stage.number}</span><strong>${stage.title}</strong><small>${stage.place}</small></button>${index < paulJourney.length - 1 ? '<i aria-hidden="true"></i>' : ''}`).join('')}</div>
        <div class="journey-detail" id="journey-detail" role="tabpanel" aria-live="polite" data-reveal></div>
        <div class="journey-navigation"><button class="button button--ghost" data-journey-prev>${icon('left')} Etapa anterior</button><span id="journey-count">01 / 06</span><button class="button button--ghost" data-journey-next>Etapa siguiente ${icon('right')}</button></div>
      </section>

      <section class="vision-cases section-space">
        ${sectionHeading('06.2', 'Mapa de visiones', 'Cuando el futuro coincide. Cuando no.', 'Compara lo que Paul ve con lo que realmente ocurre dentro de la película. No se incorporan acontecimientos posteriores.')}
        <div class="vision-filters" role="group" aria-label="Filtrar visiones"><button class="is-active" data-vision-filter="all" aria-pressed="true">Todas</button><button data-vision-filter="confirmed" aria-pressed="false">Confirmadas</button><button data-vision-filter="contradicted" aria-pressed="false">Contradichas</button><button data-vision-filter="possible" aria-pressed="false">Posibles</button></div>
        <div class="vision-case-grid">${visionCases.map((vision) => `<article class="vision-case vision-case--${vision.tone}" data-vision-tone="${vision.tone}" data-reveal><header><span class="vision-case__status"><i></i>${vision.result}</span><h3>${vision.subject}</h3></header><div class="vision-case__comparison"><div><span>Lo que ve</span><p>${vision.seen}</p></div><div><span>Lo que ocurre en 2021</span><p>${vision.outcome}</p></div></div><p class="vision-case__explanation">${vision.explanation}</p></article>`).join('')}</div>
        <div class="vision-thesis" data-reveal><span class="vision-thesis__symbol" aria-hidden="true">◎</span><div><p class="eyebrow">La prueba decisiva</p><h3>Jamis rompe la idea de un futuro literal.</h3><p>Si una visión puede mostrar como amigo a quien después será una víctima, Paul no puede confiar en las imágenes como si fueran instrucciones. Su incertidumbre no es una debilidad narrativa: es una parte esencial del conflicto.</p></div>${entityButton('concept', 'visions', 'Profundizar en las visiones')}</div>
      </section>

      <section class="identity-section section-space">
        ${sectionHeading('06.3', 'Comparativa cualitativa', 'Quién era. Quién empieza a ser.', 'No hay una escala numérica para medir una identidad. Estos contrastes resumen cambios observables y su coste.')}
        <div class="identity-table" data-reveal><div class="identity-table__head"><span></span><strong>Paul en Caladan</strong><strong>Paul al final de la película</strong></div>${[
          ['Hogar', 'Caladan y la protección Atreides', 'El desierto y una comunidad Fremen'],
          ['Identidad', 'Hijo y heredero con permiso para dudar', 'Superviviente aceptado, heredero y posible figura profética'],
          ['Capacidades', 'Entrenamiento incompleto y entorno controlado', 'La Voz, el combate y la adaptación puestos a prueba'],
          ['Futuro', 'Sueños que no comprende', 'Posibilidades múltiples y una guerra que teme'],
          ['Pérdida', 'La seguridad todavía está intacta', 'Leto, Duncan, Kynes y la inocencia de no haber matado'],
          ['Decisión', 'Quiere acompañar a Duncan a Arrakis', 'Elige quedarse con los Fremen y continuar la alianza de Leto'],
        ].map(([label, before, after]) => `<div class="identity-table__row"><span>${label}</span><p>${before}</p><p>${after}</p></div>`).join('')}</div>
      </section>

      <section class="destiny-section section-space">
        ${sectionHeading('06.4', 'Deseo y circunstancia', 'La paradoja que queda abierta', 'La película no resuelve si Paul puede cambiar el futuro. Muestra cómo incluso sus intentos de sobrevivir lo acercan al centro de una nueva fuerza política y religiosa.')}
        <div class="destiny-diagram" data-reveal>
          <div class="destiny-lane destiny-lane--desire"><span class="eyebrow">Lo que Paul expresa</span><div><strong>Quiere comprender sus sueños</strong><small>No los oculta por capricho: busca significado.</small></div><div><strong>No quiere ser duque por obligación</strong><small>Leto le ofrece amor sin esa condición.</small></div><div><strong>Rechaza la guerra santa</strong><small>La visión le produce horror, no entusiasmo.</small></div><div><strong>Intenta no matar a Jamis</strong><small>Busca una rendición que el ritual no admite.</small></div></div>
          <div class="destiny-core"><span>PAUL</span><i></i><small>¿ELECCIÓN<br>O CONVERGENCIA?</small></div>
          <div class="destiny-lane destiny-lane--pressure"><span class="eyebrow">Lo que converge sobre él</span><div><strong>El programa Bene Gesserit</strong><small>Su nacimiento altera un plan anterior.</small></div><div><strong>La conspiración imperial</strong><small>Lo convierte en fugitivo y heredero sin Casa.</small></div><div><strong>La especia y la presciencia</strong><small>Amplían lo que puede ver, no lo que puede controlar.</small></div><div><strong>La profecía Fremen</strong><small>Interpreta sus actos dentro de un relato colectivo.</small></div></div>
        </div>
        <p class="interpretation-note">${sourceBadge('interpretation')} La idea de que cada supervivencia acerca Paul a una posición de poder es una lectura narrativa. Los deseos y acontecimientos enumerados sí están presentes en la película.</p>
      </section>

      <section class="paul-final section-space"><p class="eyebrow">El final de esta primera historia</p><blockquote>«Mi padre vino a Arrakis por los Fremen. Quería una alianza con ellos.»<span>— La decisión de Paul se apoya en el proyecto de Leto, pero ya no depende de la protección de su Casa.</span></blockquote><div>${entityButton('event', 'jamis-duel', 'Volver al duelo con Jamis', 'button button--primary')}<button class="button button--ghost" data-goto-route="cronologia">Revisar toda la cronología ${icon('timeline')}</button></div></section>
    </div>
  </div>`;

  let activeStage = 0;
  const detail = container.querySelector('#journey-detail');
  const stageButtons = [...container.querySelectorAll('[data-paul-stage]')];
  function selectStage(index, focus = false) {
    activeStage = Math.max(0, Math.min(paulJourney.length - 1, index));
    const stage = paulJourney[activeStage];
    stageButtons.forEach((button, buttonIndex) => { const active = buttonIndex === activeStage; button.classList.toggle('is-active', active); button.setAttribute('aria-selected', String(active)); button.tabIndex = active ? 0 : -1; });
    const selector = container.querySelector('.journey-selector');
    const selectedButton = stageButtons[activeStage];
    const selectorBox = selector.getBoundingClientRect();
    const buttonBox = selectedButton.getBoundingClientRect();
    const left = selector.scrollLeft + buttonBox.left - selectorBox.left - (selector.clientWidth - selectedButton.offsetWidth) / 2;
    selector.scrollTo({ left: Math.max(0, left), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    detail.innerHTML = `<div class="journey-detail__header"><span class="journey-detail__number">${stage.number}</span><div><p class="eyebrow">${stage.place}</p><h3>${stage.title}</h3></div>${entityButton('event', stage.event, 'Abrir acontecimiento')}</div>
      <div class="journey-state"><div><span>Estado personal</span><p>${stage.state}</p></div><div><span>Capacidades</span><p>${stage.abilities}</p></div><div><span>Visiones</span><p>${stage.vision}</p></div></div>
      <div class="journey-tension"><div class="journey-tension__lane journey-tension__lane--desire"><span>LO QUE DESEA</span><p>${stage.desire}</p></div><div class="journey-tension__axis" aria-hidden="true"><i></i><span>↔</span><i></i></div><div class="journey-tension__lane journey-tension__lane--pressure"><span>LO QUE LO PRESIONA</span><p>${stage.pressure}</p></div></div>
      <div class="journey-change"><span>El umbral</span><p>${stage.change}</p></div>`;
    container.querySelector('#journey-count').textContent = `${stage.number} / 06`;
    container.querySelector('[data-journey-prev]').disabled = activeStage === 0;
    container.querySelector('[data-journey-next]').disabled = activeStage === paulJourney.length - 1;
    if (focus) stageButtons[activeStage].focus();
  }
  const clickHandler = (event) => {
    const stage = event.target.closest('[data-paul-stage]');
    if (stage) selectStage(Number(stage.dataset.paulStage));
    if (event.target.closest('[data-journey-prev]')) selectStage(activeStage - 1);
    if (event.target.closest('[data-journey-next]')) selectStage(activeStage + 1);
    const filter = event.target.closest('[data-vision-filter]');
    if (filter) {
      const value = filter.dataset.visionFilter;
      container.querySelectorAll('[data-vision-filter]').forEach((button) => { const active = button === filter; button.classList.toggle('is-active', active); button.setAttribute('aria-pressed', String(active)); });
      container.querySelectorAll('[data-vision-tone]').forEach((card) => { card.hidden = value !== 'all' && card.dataset.visionTone !== value; });
    }
    const scroll = event.target.closest('[data-scroll-paul]');
    if (scroll) container.querySelector('#paul-journey-section').scrollIntoView({ behavior: 'smooth' });
  };
  const keyHandler = (event) => {
    if (!event.target.closest('[data-paul-stage]') || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'Home') selectStage(0, true);
    else if (event.key === 'End') selectStage(paulJourney.length - 1, true);
    else selectStage(activeStage + (event.key === 'ArrowRight' ? 1 : -1), true);
  };
  container.addEventListener('click', clickHandler); container.addEventListener('keydown', keyHandler); selectStage(0);
  return () => { container.removeEventListener('click', clickHandler); container.removeEventListener('keydown', keyHandler); };
}
