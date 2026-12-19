import fs from 'fs';
function fix(s){
  const reps=[
    ['ampl?a','amplía'],['l?gica','lógica'],['p?blicamente','públicamente'],['dec?a','decía'],['tem?a','temía'],['mes?as','mesías'],['parec?a','parecía'],['?el pueblo','—el pueblo'],['desierto?','desierto—'],['m?todos','métodos'],['desaf?a','desafía'],['?ltima','última'],['din?stica','dinástica'],['supremac?a','supremacía'],['Despu?s','Después'],
    ['l?nea','línea'],['pol?ticamente','políticamente'],['tambi?n','también']
  ];
  for(const [a,b] of reps) s=s.split(a).join(b);
  // also fix the earlier "también" mojibake that appears as "tambi�n" maybe still in files
  s=s.replace(/tambi�n/g,'también');
  // generic safe fixes
  s=s.replace(/([A-Za-z])\?([a-z])/g,(m,a,b)=>{
    const key=a+b;
    const common={ 'a':'ía','e':'íe','i':'íi','o':'ío','u':'íu' };
    return m; // don't guess blindly
  });
  return s;
}
for(const dir of ['src/data','src/views','src/components','src/visualizations']){
  for(const f of fs.readdirSync(dir)){
    if(!f.endsWith('.js')) continue;
    const p=dir+'/'+f; const s=fs.readFileSync(p,'utf8'); const t=fix(s); if(t!==s) {fs.writeFileSync(p,t,'utf8'); console.log('fixed',p);} }
}
for(const p of ['src/main.js','src/router.js','src/utils/dom.js']){
  const s=fs.readFileSync(p,'utf8'); const t=fix(s); if(t!==s){fs.writeFileSync(p,t,'utf8'); console.log('fixed',p);} }
