export const films = {
  part1: { id: 'part1', label: 'Parte Uno', year: 2021, title: 'Dune (2021)', short: 'Dune (2021)', spoilerLabel: 'Spoilers de Dune (2021)' },
  part2: { id: 'part2', label: 'Parte Dos', year: 2024, title: 'Dune: Parte Dos (2024)', short: 'Dune: Parte Dos (2024)', spoilerLabel: 'Spoilers de Dune: Parte Dos (2024)' },
};

export const partOptions = [
  { id: 'all', label: 'Ambas', hint: '2021 + 2024' },
  { id: 'part1', label: 'Parte Uno', hint: '2021' },
  { id: 'part2', label: 'Parte Dos', hint: '2024' },
];

export const sourceTypes = {
  film: { label: 'En la película', short: 'Película', description: 'Hecho mostrado o afirmado explícitamente en las películas de Denis Villeneuve.' },
  context: { label: 'Contexto del universo', short: 'Contexto', description: 'Información de fondo necesaria para comprender lo que ocurre.' },
  interpretation: { label: 'Interpretación', short: 'Lectura', description: 'Lectura narrativa; no debe confundirse con un hecho explícito.' },
};

export const sections = [
  { id: 'inicio', label: 'Inicio', index: '00', title: 'Explorador visual' },
  { id: 'universo', label: 'Universo', index: '01', title: 'El tablero imperial' },
  { id: 'facciones', label: 'Facciones', index: '02', title: 'Lealtades y ambiciones' },
  { id: 'personajes', label: 'Personajes', index: '03', title: 'Rostros del conflicto' },
  { id: 'cronologia', label: 'Cronología', index: '04', title: 'Causa y consecuencia' },
  { id: 'historia', label: 'Historia', index: '05', title: 'La caída y el desierto' },
  { id: 'conceptos', label: 'Conceptos', index: '06', title: 'Claves del universo' },
  { id: 'paul', label: 'Paul Atreides', index: '07', title: 'El precio del destino' },
  { id: 'test', label: 'Test', index: '08', title: 'Pon a prueba lo que entendiste' },
];

export const stages = [
  { id: 'legado', label: 'El legado de Arrakis', short: 'Arrakis', range: 'Antes de la llegada Atreides', part: 'part1' },
  { id: 'caladan', label: 'El adiós a Caladan', short: 'Caladan', range: 'Decreto imperial y preparación', part: 'part1' },
  { id: 'llegada', label: 'La llegada a Arrakis', short: 'Arrakis', range: 'Primer contacto con el planeta', part: 'part1' },
  { id: 'arrakis', label: 'Arrakis', short: 'Arrakis', range: 'Primer contacto con el planeta', part: 'part1' },
  { id: 'caida', label: 'La caída de los Atreides', short: 'La caída', range: 'Traición y noche del ataque', part: 'part1' },
  { id: 'desierto', label: 'Huida al desierto', short: 'Desierto', range: 'Supervivencia y duelo', part: 'part1' },
  { id: 'umbral', label: 'El umbral Fremen', short: 'Umbral', range: 'Nuevo camino', part: 'part1' },
  { id: 'fremen', label: 'Prueba Fremen', short: 'Fremen', range: 'Nuevo camino', part: 'part1' },
  { id: 'sietch', label: 'Vida entre los Fremen', short: 'Sietch', range: 'Integración y leyenda', part: 'part2' },
  { id: 'profecia', label: 'La profecía en marcha', short: 'Profecía', range: 'Fe, política y poder', part: 'part2' },
  { id: 'guerra', label: 'La guerra por Arrakis', short: 'Guerra', range: 'Ataques y venganza', part: 'part2' },
  { id: 'imperio', label: 'El desafío al Imperio', short: 'Imperio', range: 'Confrontación final', part: 'part2' },
];

export const relationTypes = {
  lealtad: { label: 'Lealtad / servicio', color: '#8ea06a' },
  rivalidad: { label: 'Rivalidad / conflicto', color: '#c86e54' },
  control: { label: 'Control político', color: '#c49a60' },
  manipulacion: { label: 'Manipulación / influencia', color: '#a292ae' },
  alianza: { label: 'Alianza potencial / buscada', color: '#78a0a3' },
  dependencia: { label: 'Dependencia / recurso', color: '#7fb0a8' },
  profecia: { label: 'Profecía / destino', color: '#d8c59a' },
  parentesco: { label: 'Parentesco', color: '#d8c59a' },
  afecto: { label: 'Afecto', color: '#d0a6a6' },
  familia: { label: 'Familia', color: '#d1b27a' },
  traicion: { label: 'Traición', color: '#c06a5f' },
};
