import http from 'node:http';
import path from 'node:path';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const mime={'.js':'text/javascript','.css':'text/css','.html':'text/html','.json':'application/json','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg'};
const port=Number(process.env.PORT || 4173);
http.createServer(async (req,res)=>{
  try {
    const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    if (!/^\/(?:$|index\.html$|(?:src|public)\/)/.test(pathname) || pathname.includes('..') || pathname.includes('\\')) throw Error();
    const file=path.join(root,pathname==='/'?'index.html':pathname);
    const contents=await readFile(file);
    res.writeHead(200,{'Content-Type':(mime[path.extname(file)]||'application/octet-stream')+'; charset=utf-8'});
    res.end(contents);
  } catch {res.writeHead(404);res.end('Halaman tidak ditemukan');}
}).listen(port,'127.0.0.1',()=>console.log('DeCarbone berjalan di http://127.0.0.1:'+port));
