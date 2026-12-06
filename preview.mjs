import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
const args = process.argv.slice(2);
const opt = (name, fallback) => { const eq = args.find(a=>a.startsWith(name+'=')); const i = args.indexOf(name); return eq ? eq.slice(name.length+1) : i>=0 && args[i+1] && !args[i+1].startsWith('--') ? args[i+1] : fallback; };
const root = resolve(fileURLToPath(new URL('.', import.meta.url)), args.includes('--dist') ? 'dist' : '.');
const port = Number(opt('--port', process.env.PORT || '5173'));
const host = opt('--host','0.0.0.0');
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.jpeg':'image/jpeg','.jpg':'image/jpeg','.webp':'image/webp','.png':'image/png'};
createServer((req,res)=>{
  try {
    const path = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    const relative = path === '/' ? 'index.html' : path.replace(/^\/+/, '');
    const file = resolve(root,relative);
    const type = types[extname(file)];
    if (!file.startsWith(root+sep) || !type || !statSync(file).isFile()) {res.writeHead(404);res.end('Not found');return;}
    res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store'});
    if(req.method==='HEAD') res.end(); else createReadStream(file).pipe(res);
  } catch {res.writeHead(404);res.end('Not found');}
}).listen(port,host,()=>console.log(`Big O preview: http://${host}:${port}`));
