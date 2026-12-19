import fs from 'fs';

function fix(s){
  const pairs = [
    // common broken words seen
    ['tr�fico','tráfico'],['tráfico','tráfico'],
    ['espec�ficos','específicos'],['específicos','específicos'],
    ['tambi�n','también'],['m�s','más'],['est�','está'],['ser�a','sería'],['qu�','qué'],['l�der','líder'],['pol�tico','político'],['pol�tica','política'],['pol�ticas','políticas'],['econ�mica','económica'],['econ�mico','económico'],['f�sica','física'],['f�sico','físico'],['p�blica','pública'],['p�blicamente','públicamente'],['cl�sico','clásico'],['pr�ctica','práctica'],['pr�ctico','práctico'],['�til','útil'],['�tiles','útiles'],['�ltimo','último'],['�ltima','última'],['�rdenes','órdenes'],['t�cnica','técnica'],['t�cnicas','técnicas'],['tecnol�gica','tecnológica'],['estrat�gicos','estratégicos'],['estrat�gica','estratégica'],['psicol�gica','psicológica'],['ecol�gico','ecológico'],['ecol�gica','ecológica'],['b�sica','básica'],['m�quina','máquina'],['m�quinas','máquinas'],['t�pico','típico'],['cr�tica','crítica'],['cr�tico','crítico'],['m�xima','máxima'],['m�ximo','máximo'],['�nico','único'],['�nica','única'],
    ['acci�n','acción'],['traici�n','traición'],['decisi�n','decisión'],['visi�n','visión'],['posici�n','posición'],['producci�n','producción'],['extracci�n','extracción'],['administraci�n','administración'],['introducci�n','introducción'],['informaci�n','información'],['navegaci�n','navegación'],['confrontaci�n','confrontación'],['observaci�n','observación'],['elecci�n','elección'],['representaci�n','representación'],['comunicaci�n','comunicación'],['integraci�n','integración'],['protecci�n','protección'],['operaci�n','operación'],['educaci�n','educación'],['formaci�n','formación'],['coacci�n','coacción'],['situaci�n','situación'],['invasi�n','invasión'],['destrucci�n','destrucción'],['adaptaci�n','adaptación'],['extinci�n','extinción'],['reputaci�n','reputación'],['tradici�n','tradición'],['opresi�n','opresión'],['supervivencia','supervivencia'],
    ['ca�da','caída'],['Ca�da','Caída'],['ca�do','caído'],
    ['despu�s','después'],['Despu�s','Después'],
    ['oce�nico','oceánico'],['geol�gico','geológico'],['geol�gica','geológica'],['biol�gica','biológica'],
    ['Bar�n','Barón'],['bar�n','barón'],
    ['s�mbolo','símbolo'],['s�mbolos','símbolos'],
    ['coraz�n','corazón'],
    ['haza�a','hazaña'],
    ['carism�tico','carismático'],
    ['pr�cticamente','prácticamente'],
    ['gen�tico','genético'],
    ['misi�n','misión'],
    ['profec�a','profecía'],['prof�ticas','proféticas'],['prof�tica','profética'],
    ['se�al','señal'],['se�ales','señales'],['se�or','señor'],
    ['c�mo','cómo'],['C�mo','Cómo'],
    ['r�tmico','rítmico'],['r�tmicamente','rítmicamente'],['r�pidamente','rápidamente'],['r�pido','rápido'],['r�pida','rápida'],
    ['�rido','árido'],
    ['pel�cula','película'],['pel�culas','películas'],['Pel�cula','Película'],
    ['cap�tulo','capítulo'],['Cap�tulo','Capítulo'],['cap�tulos','capítulos'],
    ['p�gina','página'],
    ['cronolog�a','cronología'],['Cronolog�a','Cronología'],
    ['categor�as','categorías'],
    ['f�cil','fácil'],
    ['b�squeda','búsqueda'],
    ['d�a','día'],['d�as','días'],
    ['t�o','tío'],
    ['ni�o','niño'],
    ['h�medad','humedad'],['h�meda','húmeda'],
    ['h�roe','héroe'],
    ['t�tulo','título'],
    ['p�rdida','pérdida'],
    ['v�a','vía'],
    ['energ�a','energía'],
    ['an�lisis','análisis'],
    ['�mbito','ámbito'],
    ['tensi�n','tensión'],
    ['atenci�n','atención'],
    ['comprensi�n','comprensión'],
    ['descripci�n','descripción'],
    ['funci�n','función'],
    ['explicaci�n','explicación'],
    ['identificaci�n','identificación'],
    ['preparaci�n','preparación'],
    ['conspiraci�n','conspiración'],
    ['narraci�n','narración'],
    ['escenificaci�n','escenificación'],
    ['emoci�n','emoción'],
    ['percepci�n','percepción'],
    ['ambici�n','ambición'],
    ['misi�n','misión'],
    ['aprobaci�n','aprobación'],
    ['Evaluaci�n','Evaluación'],['evaluaci�n','evaluación'],
    ['eleg�a','elegía'],
    ['d�nde','dónde'],['D�nde','Dónde'],
    ['qu�a','quía'],
    ['podr�a','podría'],
    ['sab�a','sabía'],
    ['ser�an','serían'],
    ['har�a','haría'],
    ['dejar�a','dejaría'],
    ['seguir�a','seguiría'],
    ['morir�a','moriría'],
    ['dir�ase','dígase'],
    ['h�bil','hábil'],
    ['d�bil','débil'],
    ['Fremen?','Fremen?'], // no
    ['?Qu�','¿Qué'],['?qué','¿qué'],['?Qui�n','¿Quién'],['?C�mo','¿Cómo'],['?Por qu�','¿Por qué'],
    ['�',''], // last resort remove stray replacement char (risky but better than visible �) - will do after specific words
  ];
  // remove last-resort generic replacement for now
  pairs.pop();
  // handle specific lingering patterns
  const extra = [
    ['duque, la traici�n de Yueh','duque, la traición de Yueh'],
    ['la ca�da de la Casa Atreides','la caída de la Casa Atreides'],
    ['La ca�da de los Atreides','La caída de los Atreides'],
    ['la ca�da Atreides','la caída Atreides'],
    ['Muad?Dib','Muad’Dib'],["Muad'Dib",'Muad’Dib'],
    ['recuperaci�n','recuperación'],
    ['Lisan al-Gaib?','Lisan al-Gaib?'],
    ['todav�a','todavía'],
    ['m�dico','médico'],['M�dico','Médico'],
    ['c�lculos','cálculos'],
    ['v�ctima','víctima'],['v�ctimas','víctimas'],
    ['da�o','daño'],
    ['tambi�n','también'],
    ['aparici�n','aparición'],
    ['c�psula','cápsula'],
    ['deserci�n','deserción'],
    ['conspiraci�n Harkonnen','conspiración Harkonnen'],
    ['Aqu�','Aquí'],['aqu�','aquí'],
    ['Per�','Pero'],['pero s�lo','pero solo'],
    ['Pol�tica','Política'],['pol�tica','política'],
    ['m�todo','método'],['m�todos','métodos'],
    ['m�sica','música'],
    ['respiraci�n','respiración'],
    ['oc�ano','océano'],
  ];
  for(const [a,b] of [...extra,...pairs]) s=s.split(a).join(b);
  // contextual ? fixes
  s=s.replace(/relaci\?n/g,'relación').replace(/acci\?n/g,'acción').replace(/traici\?n/g,'traición').replace(/posici\?n/g,'posición').replace(/producci\?n/g,'producción').replace(/introducci\?n/g,'introducción').replace(/visi\?n/g,'visión').replace(/operaci\?n/g,'operación').replace(/decisi\?n/g,'decisión').replace(/elecci\?n/g,'elección').replace(/integraci\?n/g,'integración').replace(/confrontaci\?n/g,'confrontación').replace(/extracci\?n/g,'extracción').replace(/informaci\?n/g,'información').replace(/repetici\?n/g,'repetición').replace(/navegaci\?n/g,'navegación');
  s=s.replace(/ca\?da/gi,(m)=>m[0]==='C'?'Caída':'caída');
  s=s.replace(/m\?s/g,'más').replace(/despu\?s/g,'después').replace(/tambi\?n/g,'también').replace(/pol\?tic([ao])/g,'polític$1').replace(/pr\?ctic([ao])/g,'práctic$1').replace(/s\?mbolo/g,'símbolo').replace(/coraz\?n/g,'corazón').replace(/l\?der/g,'líder').replace(/haza\?a/g,'hazaña').replace(/mesi\?nic([ao])/g,'mesiánic$1').replace(/carism\?tico/g,'carismático').replace(/gen\?tico/g,'genético').replace(/misi\?n/g,'misión').replace(/profec\?a/g,'profecía').replace(/se\?al/g,'señal').replace(/espect\?culo/g,'espectáculo').replace(/acompa\?a/g,'acompaña').replace(/Bar\?n/g,'Barón').replace(/aprobaci\?n/g,'aprobación').replace(/r\?pidamente/g,'rápidamente').replace(/qui\?n/g,'quién').replace(/c\?lculos/g,'cálculos').replace(/f\?rmula/g,'fórmula').replace(/m\?dico/g,'médico').replace(/M\?dico/g,'Médico').replace(/econ\?mic([ao])/g,'económic$1').replace(/veh\?culo/g,'vehículo').replace(/m\?ltiples/g,'múltiples').replace(/b\?squeda/g,'búsqueda').replace(/p\?gina/g,'página').replace(/Cap\?tulo/g,'Capítulo').replace(/cap\?tulo/g,'capítulo').replace(/Cronolog\?a/g,'Cronología').replace(/cronolog\?a/g,'cronología').replace(/pel\?cula/g,'película').replace(/pel\?culas/g,'películas').replace(/f\?cil/g,'fácil').replace(/r\?pido/g,'rápido').replace(/r\?pida/g,'rápida').replace(/s\?lo/g,'sólo').replace(/t\?tulo/g,'título').replace(/habitaci\?n/g,'habitación').replace(/Perd\?n/g,'Perdón').replace(/tradici\?n/g,'tradición').replace(/m\?dulo/g,'módulo').replace(/energ\?a/g,'energía').replace(/d\?a/g,'día').replace(/d\?as/g,'días').replace(/t\?o/g,'tío').replace(/ni\?o/g,'niño');
  s=s.replace(/A\?o/g,'Año').replace(/a\?o/g,'año').replace(/a\?os/g,'años');
  s=s.replace(/en s�/g,'en sí').replace(/s� mismo/g,'sí mismo').replace(/s� /g,'sí ');
  s=s.replace(/d�biles/g,'débiles').replace(/d�bil/g,'débil');
  s=s.replace(/h�meda/g,'húmeda').replace(/h�medo/g,'húmedo');
  s=s.replace(/seg�n/g,'según');
  s=s.replace(/com�n/g,'común');
  s=s.replace(/ning�n/g,'ningún');
  s=s.replace(/alg�n/g,'algún');
  s=s.replace(/joven/g,'joven');
  // remaining isolated � between latin letters (common accent loss)
  s=s.replace(/([A-Za-z])�([a-z])/g,(m,a,b)=>{
    const map={a:'á',e:'é',i:'í',o:'ó',u:'ú',n:'ñ',A:'Á',E:'É',I:'Í',O:'Ó',U:'Ú',N:'Ñ'};
    // guess by common patterns
    return a+ (map[b] || 'í') + b; // weak fallback
  });
  return s;
}

const files = [
  'src/data/locations.js','src/data/characters.js','src/data/factions.js','src/data/concepts.js',
  'src/data/events.js','src/data/chapters.js','src/data/paul-journey.js','src/data/meta.js','src/data/relationships.js','src/data/index.js',
  'src/main.js','src/router.js','src/utils/dom.js','src/components/search.js','src/components/detail-panel.js',
  'src/views/home.js','src/views/story.js','src/views/timeline.js','src/views/factions.js','src/views/concepts.js','src/views/paul.js','src/views/universe.js','src/visualizations/cause-graph.js','src/visualizations/relationship-network.js','src/visualizations/concept-map.js'
];
for(const f of files){ if(!fs.existsSync(f)) continue; const s=fs.readFileSync(f,'utf8'); const t=fix(s); if(t!==s){ fs.writeFileSync(f,t,'utf8'); console.log('fixed',f); } }
