import fs from 'fs';
function fixFile(f){
  if(!fs.existsSync(f)) return;
  let s=fs.readFileSync(f,'utf8');
  const reps=[
    ['act?a','actúa'],['coordinaci?n','coordinación'],['reputaci?n','reputación'],['presi?n','presión'],['observa c?mo','observa cómo'],['Hace cre?ble','Hace creíble'],['v?nculo','vínculo'],['tensi?n','tensión'],['inter?s','interés'],['f?físico','físico'],['se?al','señal'],['dise?ado','diseñado'],['M?s tarde','Más tarde'],['podr?a','podría'],['l?quido','líquido'],['biolog?a','biología'],['Con ?l','Con él'],['Visi?n','Visión'],['destrucci?n','destrucción'],['quer?a','quería'],['m?s cercano','más cercano'],['pr?ctica','práctica'],['canci?n','canción'],
  ];
  for(const [a,b] of reps) s=s.split(a).join(b);
  s=s.replace(/c\?mo/g,'cómo').replace(/qu\? /g,'qué ').replace(/m\?s/g,'más').replace(/a\?n/g,'aún').replace(/r\?a/g,'ría').replace(/i\?n/g,'ión');
  s=s.replace(/mujeres Fremen y tambi�n refuerza/g,'mujeres Fremen y también refuerza');
  s=s.replace(/evalu?a/g,'evalúa').replace(/aprobaci\?n/g,'aprobación');
  fs.writeFileSync(f,s,'utf8');
}
['src/data/events.js','src/data/chapters.js','src/data/concepts.js','src/data/paul-journey.js','src/data/characters.js','src/data/factions.js','src/views/concepts.js','src/components/search.js','src/main.js','src/router.js','src/data/index.js','src/data/meta.js','src/views/universe.js','src/views/factions.js','src/views/timeline.js','src/components/detail-panel.js'].forEach(fixFile);
console.log('ok');
