import {readFile,writeFile,readdir} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const read=p=>readFile(path.join(root,p));
const content=async p=>(await read(p)).toString('utf8');
const files={};
async function packAssets(folder){
  for(const entry of await readdir(path.join(root,folder),{withFileTypes:true})){
    const name=folder+'/'+entry.name;
    if(name==='src/data/mapbox.json')continue;
    if(entry.isDirectory()){await packAssets(name);continue;}
    if(name.endsWith('.json'))files[name]=JSON.parse(await content(name));
    else{
      const mime=name.endsWith('.webp')?'image/webp':'image/svg+xml';
      files[name]='data:'+mime+';base64,'+(await read(name)).toString('base64');
    }
  }
}
await packAssets('public/assets');await packAssets('src/data');
const jsFiles=['src/main.js',...(await readdir(path.join(root,'src/modules'))).filter(f=>f.endsWith('.js')).map(f=>'src/modules/'+f)];
const imports={};
for(const file of jsFiles){
  const js=(await content(file)).replace(/(from\s*|import\(\s*)'([^']+)'/g,(_,prefix,spec)=>prefix+"'dc/"+path.posix.normalize(path.posix.join(path.posix.dirname(file),spec))+"'");
  imports['dc/'+file]='data:text/javascript;base64,'+Buffer.from(js).toString('base64');
}
let html=await content('index.html');
const css=(await content('src/styles/site.css')).replace(/url\('\.\.\/\.\.\/(public\/[^']+)'\)/g,(_,p)=>'url("'+files[p]+'")');
html=html.replace('<link rel="stylesheet" href="src/styles/site.css">',()=>'<style>'+css+'</style>')
  .replace(/(href|src)="(public\/[^"]+)"/g,(_,attr,file)=>attr+'="'+files[file]+'"')
  .replace('<script type="module" src="src/main.js"></script>',()=>'<script id="packed-assets" type="application/json">'+JSON.stringify(files).replaceAll('<','\\u003c')+'</script><script type="importmap">'+JSON.stringify({imports})+'</script><script type="module">import "dc/src/main.js";</script>');
await writeFile(path.join(root,'dist','DeCarbone.html'),html);
console.log('Versi offline tersedia di dist/DeCarbone.html');

