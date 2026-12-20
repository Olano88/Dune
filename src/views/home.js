import { characters, concepts, events, factions, sections, filterByPart } from '../data/index.js';
import { entityButton, icon, sectionHeading, renderSpoilerNotice, routeGuide } from '../utils/dom.js';

export function renderHome(container, { part = 'all', showPartPrompt = false } = {}) {
  const routes = sections.filter((section) => !['inicio'].includes(section.id));
  const visibleEvents = filterByPart(events, part);
  const visibleCharacters = filterByPart(characters, part);
  const visibleFactions = filterByPart(factions, part);
  const visibleConcepts = filterByPart(concepts, part).filter((item) => item.featured);
  container.innerHTML = `
    <section class="home-hero">
      <div class="home-hero__backdrop" role="img" aria-label="Dunas de Arrakis bajo un sol inmenso"></div>
      <div class="home-hero__grain" aria-hidden="true"></div>
      <div class="home-hero__content page-shell">
        <p class="home-hero__tagline" data-hero-item>Idurre, bi pelikulako atzeapenakin ta lotsa puta gabe.</p>
        <p class="eyebrow hero-eyebrow" data-hero-item>Archivo visual de Denis Villeneuve · 2021-2024</p>
        <h1 class="home-hero__title" data-hero-item><span>DUNE</span><small>Explorador visual</small></h1>
        <p class="home-hero__intro" data-hero-item>Dos películas. Un planeta. Una lucha por el poder.<br> Sigue la historia, entiende las fuerzas y navega sin perderte.</p>
        <div class="home-hero__actions" data-hero-item>
          <button class="button button--primary" data-goto-route="historia">Empezar por la historia ${icon('arrow')}</button>
          <button class="button button--ghost" data-goto-route="cronologia">Ver causa y efecto ${icon('timeline')}</button>
        </div>
        ${renderSpoilerNotice(part, { showPartPrompt })}
      </div>
      <div class="home-hero__coordinates" aria-hidden="true"><span>ARRAKIS</span><span>ARCHIVO NARRATIVO · PARTE UNO Y DOS</span></div>
      <div class="scroll-cue" aria-hidden="true"><span></span>DESCIENDE PARA EXPLORAR</div>
    </section>

    <section class="start-here page-shell section-space" id="empieza-aqui">
      ${routeGuide('inicio')}
      ${sectionHeading('00', 'Empieza aquí', 'Elige una ruta de lectura', 'No hace falta verlo todo de golpe. Estas rutas te dicen por dónde entrar según tu tiempo.')}
      <div class="start-paths" data-reveal>
        <button class="start-path" data-goto-route="historia">
          <span class="start-path__label">Ruta rápida · 10 min</span>
          <strong>Entender la película</strong>
          <p>Historia → Universo → Paul. Lo esencial para seguir la trama y el conflicto.</p>
          <span class="start-path__action">Comenzar ${icon('arrow')}</span>
        </button>
        <button class="start-path" data-goto-route="cronologia">
          <span class="start-path__label">Ruta completa</span>
          <strong>Ver cómo encaja todo</strong>
          <p>Historia → Universo → Facciones → Personajes → Cronología → Conceptos → Paul.</p>
          <span class="start-path__action">Ver recorrido ${icon('arrow')}</span>
        </button>
        <button class="start-path" data-open-search>
          <span class="start-path__label">Consultar</span>
          <strong>Buscar una duda concreta</strong>
          <p>Usa búsqueda o entra por Conceptos/Facciones para resolver un nombre o idea.</p>
          <span class="start-path__action">Abrir búsqueda ${icon('search')}</span>
        </button>
      </div>
      <div class="start-tip" data-reveal><span>Consejo</span><p>Usa el selector <strong>Parte Uno / Parte Dos / Ambas</strong> en la cabecera o el menú para controlar spoilers y enfocar la lectura.</p></div>
    </section>

    <section class="home-manifesto page-shell section-space">
      <div class="manifesto-number" aria-hidden="true">10 191</div>
      <div><p class="eyebrow">Lo importante</p><h2>Lee las fuerzas que mueven<br>la historia.</h2></div>
      <div class="manifesto-copy"><p>El Imperio mueve piezas. Las Casas luchan por Arrakis. Los Fremen defienden su hogar. Las Bene Gesserit empujan una profecía.</p><p>En el centro, Paul intenta distinguir entre <strong>elegir</strong> y <strong>ser empujado por el destino</strong>.</p></div>
    </section>

    <section class="causal-preview">
      <div class="page-shell">
        ${sectionHeading('00.1', 'La historia en 4 pasos', 'De la trampa al umbral', 'Una vista rápida. Abre cada paso para ver el detalle solo cuando lo necesites.')}
        <div class="causal-preview__track" data-reveal>
          ${[
            ['imperial-decree', '01', 'El decreto', 'Arrakis cambia de manos'],
            ['atreides-fall', '02', 'La caída', 'Los Atreides pierden todo'],
            ['desert-power', '03', 'El desierto', 'Paul aprende el poder Fremen'],
            ['final-duel', '04', 'La decisión', 'El destino se vuelve político'],
          ].map(([id, number, title, text], index) => `
            <button class="causal-preview__node" data-entity-type="event" data-entity-id="${id}">
              <span class="causal-preview__number">${number}</span><span class="causal-preview__dot"></span><strong>${title}</strong><small>${text}</small><span class="causal-preview__open">Abrir hito ${icon('arrow')}</span>
            </button>${index < 3 ? '<span class="causal-preview__arrow" aria-hidden="true">→</span>' : ''}`).join('')}
        </div>
      </div>
    </section>

    <section class="explore-routes page-shell section-space">
      ${sectionHeading('00.2', 'Secciones', 'Elige qué quieres entender', 'Cada sección tiene un resumen al inicio y enlaces al siguiente paso.')}
      <div class="route-grid">
        ${routes.map((route, index) => `
          <button class="route-card route-card--${route.id}" data-goto-route="${route.id}" data-reveal>
            <span class="route-card__index">${route.index}</span><span class="route-card__icon">${icon(['compass', 'network', 'network', 'timeline', 'book', 'plus', 'eye', 'check'][index])}</span>
            <h3>${route.label}</h3><p>${route.title}</p><span class="route-card__action">${route.id === 'test' ? 'Hacer el test' : 'Explorar'} ${icon('arrow')}</span>
          </button>`).join('')}
      </div>
    </section>

    <section class="home-entities section-space">
      <div class="page-shell">
        ${sectionHeading('00.3', 'Puntos de entrada', 'Empieza por algo concreto')}
        <div class="home-entity-grid">
          <article class="feature-entity feature-entity--paul" data-reveal><div><span class="eyebrow">Personaje</span><h3>Paul Atreides</h3><p>${characters.find((item) => item.id === 'paul').summary}</p>${entityButton('character', 'paul', 'Abrir ficha de Paul', 'button button--ghost')}</div></article>
          <article class="feature-entity" data-reveal><span class="feature-entity__glyph" aria-hidden="true">◌</span><span class="eyebrow">Concepto</span><h3>La especia</h3><p>${concepts.find((item) => item.id === 'spice').summary}</p>${entityButton('concept', 'spice', 'Comprender el melange')}</article>
          <article class="feature-entity" data-reveal><span class="feature-entity__glyph feature-entity__glyph--blue" aria-hidden="true">≈</span><span class="eyebrow">Facción</span><h3>Los Fremen</h3><p>${factions.find((item) => item.id === 'fremen').summary}</p>${entityButton('faction', 'fremen', 'Conocer a los Fremen')}</article>
        </div>
        <div class="archive-stats" aria-label="Contenido del archivo">
          <div><strong>${visibleFactions.length}</strong><span>facciones</span></div><div><strong>${visibleCharacters.length}</strong><span>personajes</span></div><div><strong>${visibleEvents.length}</strong><span>hitos</span></div><div><strong>${visibleConcepts.length}</strong><span>claves</span></div>
        </div>
      </div>
    </section>`;
  return () => {};
}
