import fs from 'fs';
const files = ['src/data/locations.js','src/data/characters.js'];
for (const file of files) {
  let s = fs.readFileSync(file,'utf8');
  s = s.replace(/(^  \{ id: '[^']+',)(?!\r?\n    part:)/gm, "$1\n    part: 'part1',");
  fs.writeFileSync(file,s,'utf8');
  console.log(file, (s.match(/part: 'part1'/g)||[]).length);
}
// paulJourney objects: first has part, others missing
{
  const file='src/data/paul-journey.js';
  let s=fs.readFileSync(file,'utf8');
  s=s.replace(/(^  \{\n    id: '[^']+',)(?!\n    part:)/gm, "$1\n    part: 'part1',");
  // also visionCases? they don't have part; leave
  fs.writeFileSync(file,s,'utf8');
  console.log(file, (s.match(/part: 'part1'/g)||[]).length);
}
