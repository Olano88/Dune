export const chapters = [
  {
    id: 'heredero',
    part: 'part1', number: 'I', title: 'El heredero de dos educaciones', subtitle: 'Paul antes de Arrakis', image: '/Dune/images/caladan.svg', events: ['imperial-decree', 'paul-training', 'gom-jabbar'], concepts: ['visions', 'voice', 'kwisatz-haderach'],
    intro: 'Paul no comienza como un mesías, sino como un hijo al que varias instituciones preparan para funciones distintas.',
    paragraphs: [
      'En Caladan, Leto le enseña una idea de liderazgo basada en la responsabilidad y el afecto. Gurney y Duncan lo entrenan para defenderse; Jessica le transmite disciplinas Bene Gesserit que ni siquiera los miembros de su propia Casa comprenden por completo. Paul domina fragmentos de todos esos lenguajes, pero todavía no sabe cómo integrarlos.',
      'El decreto imperial transforma esa educación en una preparación urgente. Los Atreides deben sustituir a los Harkonnen en Arrakis, fuente de la especia y centro de una trampa que Leto intuye. Paul quiere acompañar a Duncan por adelantado y comparte parte de sus sueños, pero los adultos todavía deciden por él.',
      'El Gom Jabbar revela su capacidad para dominar el miedo. No demuestra que sea el Kwisatz Haderach: solo confirma que merece ser observado por una hermandad cuyo programa Jessica alteró al tener un hijo. Desde el principio, el futuro de Paul es una conversación entre lo que siente, lo que aprende y lo que otros planean.',
    ],
    flow: [
      { title: 'Prestigio Atreides', text: 'El Emperador percibe una amenaza política.', event: 'imperial-decree' },
      { title: 'Traslado a Arrakis', text: 'La concesión aleja a Leto de su base segura.', event: 'imperial-decree' },
      { title: 'Un hijo inesperado', text: 'Jessica ha alterado el programa de linajes.', event: 'gom-jabbar' },
      { title: 'Paul bajo observación', text: 'Sus capacidades importan a Atreides y Bene Gesserit.', event: 'paul-training' },
    ],
  },
  {
    id: 'llegada',
    part: 'part1', number: 'II', title: 'Una bienvenida escrita por otros', subtitle: 'Los primeros días en Arrakeen', image: '/Dune/images/arrakis-hero.svg', events: ['arrival-arrakis', 'mapes-crysknife', 'hunter-seeker'], concepts: ['lisan-al-gaib', 'crysknife', 'ecology'],
    intro: 'Arrakis recibe a los Atreides con una mezcla de expectación religiosa, infraestructura saboteada y amenazas internas.',
    paragraphs: [
      'Los gritos de Lisan al-Gaib parecen una adhesión espontánea, pero Jessica conoce su origen: las Bene Gesserit sembraron creencias protectoras en distintos mundos. Para los Fremen creyentes, pequeños gestos de madre e hijo adquieren un significado extraordinario. Para Paul, esa interpretación llega antes de que pueda ofrecer una identidad propia.',
      'Mapes materializa esa tensión. Su crysknife es a la vez una prueba y un reconocimiento. Jessica no necesita ser realmente una figura sagrada para activar una respuesta religiosa: le basta con conocer los signos adecuados. La escena distingue la eficacia social de una profecía de su verdad sobrenatural.',
      'Mientras tanto, el atentado del cazador-buscador muestra que el enemigo ha penetrado la residencia. Las palmeras, el agua y los equipos de extracción explican el mismo sistema desde otros ángulos: los gobernantes forasteros disfrutan de recursos costosos mientras la población soporta las condiciones de la ocupación.',
    ],
    flow: [
      { title: 'Profecías sembradas', text: 'La Missionaria Protectiva prepara un marco de creencias.', event: 'arrival-arrakis' },
      { title: 'Señales reconocidas', text: 'Jessica y Paul encajan en expectativas ya existentes.', event: 'mapes-crysknife' },
      { title: 'Protección y condicionamiento', text: 'La profecía puede salvarlos y también apropiarse de sus actos.', event: 'mapes-crysknife' },
    ],
  },
  {
    id: 'intriga',
    part: 'part1', number: 'III', title: 'La conspiración imperial', subtitle: 'Por qué el Emperador necesita a los Harkonnen', image: '/Dune/images/sandworm.svg', events: ['harkonnen-bargain', 'stilgar-parley'], concepts: ['sardaukar', 'spice', 'bene-gesserit'],
    intro: 'El ataque a los Atreides no es solo una venganza: es una operación de equilibrio imperial.',
    paragraphs: [
      'Leto inspira una lealtad que el Emperador no puede controlar con facilidad. Entregarle Arrakis lo coloca en una posición aparentemente poderosa, pero también lo expone a un enemigo que conoce el territorio, las instalaciones y el valor económico de cada día de producción.',
      'Los Harkonnen aportan el ejército visible y el deseo de venganza. El Emperador aporta Sardaukar camuflados y la cobertura política. Si la operación triunfa, desaparece una Casa incómoda sin una agresión imperial declarada. Si la verdad se conoce, otras Grandes Casas podrían temer ser las siguientes.',
      'Mohiam negocia una excepción para Jessica y Paul porque ambos conservan valor para las Bene Gesserit. El Barón acepta con una argucia: no los ejecutará con sus propias manos, sino que los entregará al desierto. La protección obtenida por la hermandad es, por tanto, ilusoria.',
    ],
    flow: [
      { title: 'Una Casa demasiado influyente', text: 'El prestigio de Leto preocupa al Emperador.', event: 'imperial-decree' },
      { title: 'Un enemigo disponible', text: 'Los Harkonnen quieren recuperar Arrakis.', event: 'harkonnen-bargain' },
      { title: 'Fuerza imperial encubierta', text: 'Los Sardaukar garantizan la superioridad militar.', event: 'harkonnen-bargain' },
      { title: 'Una crisis política potencial', text: 'La verdad podría enfrentar al Emperador con otras Casas.', event: 'ecology-station' },
    ],
  },
  {
    id: 'desierto-poder',
    part: 'part1', number: 'IV', title: 'El poder del desierto', subtitle: 'La apuesta de Leto y la lección del gusano', image: '/Dune/images/sandworm.svg', events: ['stilgar-parley', 'spice-rescue'], concepts: ['fremen', 'sandworms', 'spice', 'stillsuits'],
    intro: 'Leto intenta construir su supervivencia sobre una alianza local, no únicamente sobre el monopolio económico.',
    paragraphs: [
      'Duncan descubre que los Fremen son más numerosos y capaces de lo que sugieren los informes Harkonnen. Stilgar no ofrece sumisión, pero la conversación con Leto establece respeto. El duque entiende que una administración sostenible necesita a quienes conocen Arrakis.',
      'La visita a la cosechadora enfrenta esa ambición con la realidad industrial. La especia debe extraerse en terreno abierto, la maquinaria produce ritmos que atraen a los gusanos y el carguero ausente convierte cada minuto en una amenaza mortal. La riqueza imperial depende de trabajadores expuestos a un ecosistema que no pueden dominar.',
      'Leto elige salvar a la tripulación aunque eso signifique perder una máquina valiosísima. Kynes lo observa y modifica su juicio. Paul, en cambio, queda absorbido por las visiones intensificadas por la especia. La escena enfrenta tres respuestas a Arrakis: explotarlo, gobernarlo con alianzas o percibirlo de un modo que todavía no se puede controlar.',
    ],
    flow: [
      { title: 'Maquinaria vulnerable', text: 'La extracción depende de un rescate aéreo puntual.', event: 'spice-rescue' },
      { title: 'El gusano se acerca', text: 'El carguero no llega y la tripulación queda atrapada.', event: 'spice-rescue' },
      { title: 'Leto prioriza personas', text: 'Kynes reconoce un gobernante distinto.', event: 'spice-rescue' },
      { title: 'Paul inhala especia', text: 'Sus visiones ganan intensidad en plena emergencia.', event: 'spice-rescue' },
    ],
  },
  {
    id: 'caida',
    part: 'part1', number: 'V', title: 'La noche de la traición', subtitle: 'Por qué caen los Atreides', image: '/Dune/images/arrakis-hero.svg', events: ['atreides-fall', 'leto-last-blow'], concepts: ['shields', 'sardaukar', 'spice'],
    intro: 'La fortaleza Atreides cae porque la presión exterior coincide con una fractura íntima.',
    paragraphs: [
      'Los Harkonnen retienen a Wanna, la esposa de Yueh. Esa coacción rompe la seguridad que su condición de médico Suk parecía garantizar. Yueh desactiva los escudos e inmoviliza a Leto, pero no se limita a obedecer: deja equipo para Paul y Jessica e instala en el duque una cápsula destinada a matar al Barón.',
      'La invasión combina el sabotaje con una fuerza muy superior. Los Sardaukar imperiales combaten sin mostrar su verdadera identidad y los Atreides, aislados de Caladan, no pueden reorganizarse. La película presenta una destrucción abrumadora, no una escaramuza de la que la Casa pueda recuperarse de inmediato.',
      'El último acto de Leto mata a Piter, pero no al Barón. Yueh también muere. La noche termina sin una victoria moral que compense la derrota: Paul ha perdido a su padre, su hogar y la estructura que confería significado a su título.',
    ],
    flow: [
      { title: 'Coacción sobre Yueh', text: 'El Barón utiliza a Wanna para romper su lealtad.', event: 'atreides-fall' },
      { title: 'Escudos desactivados', text: 'La defensa interior queda abierta a la invasión.', event: 'atreides-fall' },
      { title: 'Ataque conjunto', text: 'Harkonnen y Sardaukar destruyen la fuerza Atreides.', event: 'atreides-fall' },
      { title: 'Respuesta incompleta', text: 'Leto muere y el Barón sobrevive al veneno.', event: 'leto-last-blow' },
    ],
  },
  {
    id: 'huida',
    part: 'part1', number: 'VI', title: 'Madre e hijo contra el desierto', subtitle: 'La Voz, la especia y el miedo al futuro', image: '/Dune/images/paul-journey.svg', events: ['voice-escape', 'tent-visions'], concepts: ['voice', 'visions', 'stillsuits', 'kwisatz-haderach'],
    intro: 'Fuera de la residencia, los títulos desaparecen y solo quedan las capacidades aprendidas.',
    paragraphs: [
      'Paul logra usar la Voz en el ornitóptero y libera a Jessica de la mordaza. Juntos invierten la relación de poder con sus captores. Es la primera vez que sus disciplinas separadas funcionan como una sola estrategia de supervivencia.',
      'El fremkit de Yueh les permite resistir la primera noche. Los trajes destiladores recuperan la humedad del cuerpo y convierten el propio consumo de agua en una disciplina. El anillo ducal conserva un valor simbólico, aunque ya no exista el aparato político que lo respaldaba.',
      'En la tienda, las visiones de Paul revelan multitudes combatiendo en su nombre. Su dolor por Leto se mezcla con rabia contra Jessica y miedo a sí mismo. No desea esa guerra. Sin embargo, cuanto más se aleja de la protección Atreides, más cerca está de ocupar el centro religioso que podría hacerla posible.',
    ],
    flow: [
      { title: 'Condenados al desierto', text: 'El Barón cumple su promesa solo en apariencia.', event: 'voice-escape' },
      { title: 'La Voz funciona', text: 'Paul y Jessica recuperan el control del ornitóptero.', event: 'voice-escape' },
      { title: 'Especia y presciencia', text: 'Las visiones se expanden durante la noche.', event: 'tent-visions' },
      { title: 'Un futuro rechazado', text: 'Paul ve una guerra santa que no quiere provocar.', event: 'tent-visions' },
    ],
  },
  {
    id: 'perdidas',
    part: 'part1', number: 'VII', title: 'El último refugio', subtitle: 'Duncan, Kynes y el fin de la antigua vida', image: '/Dune/images/sandworm.svg', events: ['ecology-station', 'duncan-last-stand', 'kynes-sacrifice', 'coriolis-storm'], concepts: ['ecology', 'sardaukar', 'visions', 'sandworms'],
    intro: 'La estación ecológica ofrece una última posibilidad política y la convierte en una sucesión de despedidas.',
    paragraphs: [
      'Kynes muestra un Arrakis pensado para generaciones futuras, no para balances trimestrales de extracción. Paul todavía imagina una solución de Gran Casa: denunciar la participación imperial y negociar una unión matrimonial. El asalto Sardaukar impide comprobar si esa estrategia habría funcionado.',
      'Duncan repite en la realidad la muerte que Paul había soñado. Su sacrificio abre una ruta de escape y cierra la etapa de los mentores Atreides. Kynes, herida poco después, atrae a Shai-Hulud sobre sí misma y sobre los soldados. Ambos mueren para que madre e hijo sigan adelante.',
      'En la tormenta, Paul deja de oponerse a cada fuerza exterior. La visión de Jamis le orienta hacia una forma de adaptación. Este aprendizaje no elimina su entrenamiento anterior: lo combina con una lógica de supervivencia propia del desierto.',
    ],
    flow: [
      { title: 'Una salida política', text: 'Paul considera exponer al Emperador ante las Grandes Casas.', event: 'ecology-station' },
      { title: 'El refugio es localizado', text: 'Los Sardaukar impiden desarrollar el plan.', event: 'duncan-last-stand' },
      { title: 'Dos sacrificios', text: 'Duncan y Kynes permiten que la huida continúe.', event: 'kynes-sacrifice' },
      { title: 'Adaptación', text: 'Paul atraviesa la tormenta dejando de resistirse a ella.', event: 'coriolis-storm' },
    ],
  },
  {
    id: 'fremen-final',
    part: 'part1', number: 'VIII', title: 'El umbral Fremen', subtitle: 'Jamis, Chani y la elección de quedarse', image: '/Dune/images/paul-journey.svg', events: ['fremen-encounter', 'jamis-duel'], concepts: ['fremen', 'crysknife', 'visions', 'lisan-al-gaib'],
    intro: 'El final no corona a Paul: lo somete a una comunidad con normas, desacuerdos y criterios propios.',
    paragraphs: [
      'Stilgar protege a los recién llegados por lo que han demostrado y por lo que podrían representar. Jamis se opone; Chani no cree que Paul sea el Lisan al-Gaib. La comunidad no habla con una sola voz. Jessica consigue respeto al vencer a Stilgar, mientras Paul demuestra que puede defenderse al reducir a Jamis.',
      'El desafío ritual convierte esa tensión en un duelo a muerte. Paul intenta obtener una rendición porque nunca ha matado. Para los observadores Fremen, su piedad parece incluso crueldad: prolonga un combate cuyas reglas no admiten ese desenlace. Finalmente mata a Jamis y sostiene su cuerpo.',
      'La visión de un Jamis amable no se ha cumplido literalmente. Paul aprende que presciencia no significa disponer de un guion cerrado. Aun así, decide continuar con los Fremen y retomar desde otro lugar la alianza que Leto buscaba. El gusano montado al final revela una relación con el desierto que ningún informe imperial había comprendido.',
    ],
    flow: [
      { title: 'Protección discutida', text: 'Stilgar acepta a los forasteros; Jamis lo rechaza.', event: 'fremen-encounter' },
      { title: 'Duelo ritual', text: 'Paul actúa como campeón de Jessica.', event: 'jamis-duel' },
      { title: 'Primera muerte', text: 'Mata a Jamis y la visión amable se quiebra.', event: 'jamis-duel' },
      { title: 'Decisión de quedarse', text: 'Continúa con los Fremen: comienza otra etapa.', event: 'jamis-duel' },
    ],
  },
  {
    id: 'muad-dib',
    part: 'part2', number: 'IX', title: "Muad'Dib entre los Fremen", subtitle: 'El desierto se convierte en hogar', image: '/Dune/images/arrakis-hero.svg', events: ['spice-harvest-ambush', 'life-in-sietch'], concepts: ['fremen', 'spice', 'water'],
    intro: 'La supervivencia deja de ser suficiente: Paul empieza a vivir como Fremen y a luchar junto a ellos.',
    paragraphs: [
      'En Parte Dos, Paul y Jessica se integran en Sietch Tabr y aprenden la vida diaria del desierto: conservar agua, moverse por la arena y confiar en la comunidad. Chani entrena a Paul y combate a su lado contra los Harkonnen.',
      'Las emboscadas a las cosechadoras de especia muestran el cambio. Paul combate junto a Stilgar y Chani, usa el terreno a su favor y gana reputación bajo el nombre de Muad\'Dib. Para los Harkonnen es una amenaza; para algunos Fremen, una señal. Pero la leyenda crece más rápido que la voluntad de Paul de controlarla.'
    ],
    flow: [
      { event: 'spice-harvest-ambush', title: 'Ataque a la especia', text: 'Muad\'Dib golpea a los Harkonnen.' },
      { event: 'life-in-sietch', title: 'Vida en el sietch', text: 'Paul aprende a pertenecer.' },
      { event: 'muad-dib-rises', title: 'La leyenda crece', text: 'El nombre se extiende.' },
    ],
  },
  {
    id: 'profecia-y-poder',
    part: 'part2', number: 'X', title: 'La profecía se vuelve poder', subtitle: 'Fe, política y una elección peligrosa', image: '/Dune/images/paul-journey.svg', events: ['water-of-life', 'south-awakening', 'feyd-introduction'], concepts: ['water-of-life', 'lisan-al-gaib', 'bene-gesserit', 'visions'],
    intro: 'Paul teme la guerra santa, pero el camino al poder pasa por aceptar la fe que lo rodea.',
    paragraphs: [
      'Jessica bebe el Agua de la Vida y se convierte en Reverenda Madre. El ritual la une al pasado de las mujeres Fremen y también refuerza la narrativa mesiánica alrededor de su hijo. Es una victoria espiritual con consecuencias políticas: la fe puede movilizar ejércitos.',
      'Mientras tanto, en Giedi Prime emerge Feyd-Rautha como nuevo heredero Harkonnen, un enemigo diseñado para el choque final. Paul viaja al sur, bebe el Agua de la Vida y su visión se amplía. Entonces toma una decisión clave: usar la profecía como arma, aunque eso acerque el futuro violento que había temido.'
    ],
    flow: [
      { event: 'water-of-life', title: 'Ritual', text: 'Jessica cruza el umbral.' },
      { event: 'feyd-introduction', title: 'Nuevo enemigo', text: 'Feyd-Rautha aparece.' },
      { event: 'south-awakening', title: 'Despertar', text: 'Paul acepta el poder de la profecía.' },
    ],
  },
  {
    id: 'caida-del-imperio',
    part: 'part2', number: 'XI', title: 'La caída del Imperio en Arrakis', subtitle: 'Venganza, trono y guerra abierta', image: '/Dune/images/sandworm.svg', events: ['atreides-arsenal', 'attack-on-arrakeen', 'spice-ultimatum', 'final-duel', 'chani-leaves'], concepts: ['sandworms', 'spice', 'lisan-al-gaib'],
    intro: 'La guerra deja de ser oculta. Paul lleva a los Fremen a Arrakeen y enfrenta al Emperador.',
    paragraphs: [
      'Gurney conduce a Paul al escondite donde Leto guardó el arsenal Atreides. Durante la ofensiva, Paul abre una brecha en las defensas de Arrakeen y los fremen avanzan a lomos de gusanos. Antes del duelo, Paul advierte a las Grandes Casas que destruirá los campos de especia si atacan.',
      'Paul anuncia su intención de casarse con Irulan, derrota a Feyd-Rautha y obliga a Shaddam IV a ceder. Las Grandes Casas rechazan su ascenso y Paul envía a los fremen a combatirlas. Chani deja la corte y llama a un gusano en las dunas. La película cierra con su rostro mientras espera.'
    ],
    flow: [
      { event: 'atreides-arsenal', title: 'El arsenal', text: 'Gurney revela dónde lo escondió Leto.' },
      { event: 'attack-on-arrakeen', title: 'Asalto', text: 'Arrakeen cae ante los fremen.' },
      { event: 'spice-ultimatum', title: 'Ultimátum', text: 'Paul amenaza los campos de especia.' },
      { event: 'final-duel', title: 'Duelo', text: 'Paul vence a Feyd-Rautha.' },
      { event: 'chani-leaves', title: 'Partida', text: 'Chani regresa sola al desierto.' },
    ],
  },

];
