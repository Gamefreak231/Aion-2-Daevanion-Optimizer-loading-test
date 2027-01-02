// Local version of the optimizer with an embedded Armory client. No dependencies.
import http from 'node:http'
import {readFile} from 'node:fs/promises'
import {spawn} from 'node:child_process'
import worker from './worker/worker.mjs'
let base
const server=http.createServer(async (req,res)=>{
 res.setHeader('Cache-Control','no-store')
 res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('X-Frame-Options','SAMEORIGIN')
 const fail=n=>{res.writeHead(n);res.end()}
 try{
  if(req.method!=='GET'||req.headers.host!==new URL(base).host)return fail(403)
  const u=new URL(req.url,base)
  if(u.origin!==base)return fail(403)
  const path=u.pathname
  if(['/search','/profile','/board'].includes(path)){
   if(req.headers['sec-fetch-site']!=='same-origin'&&req.headers.origin!==base)return fail(403)
   const result=await worker.fetch(new Request(u,{headers:{Origin:base}}),{SITE_ORIGIN:base})
   res.writeHead(result.status,{'Content-Type':'application/json'})
   return res.end(await result.text())
  }
  if(path==='/armory-config.js'){
   res.writeHead(200,{'Content-Type':'text/javascript'})
   return res.end('window.ARMORY_ENDPOINT=location.origin')
  }
  const file=path==='/'?'index.html':path.slice(1)
  if(!/^(index\.html|media\/(skills\/[A-Za-z]+\.js|[A-Za-z-]+\.webp))$/.test(file))return fail(404)
  const data=await readFile(new URL(file,import.meta.url))
  res.writeHead(200,{'Content-Type':file.endsWith('.html')?'text/html; charset=utf-8':file.endsWith('.js')?'text/javascript':'image/webp'})
  res.end(data)
 }catch{fail(500)}
})
server.on('error',()=>{console.error('Could not open port 42715. Is the optimizer already running?');process.exitCode=1})
server.listen(42715,'127.0.0.1',()=>{
 base='http://127.0.0.1:'+server.address().port
 console.log('AION 2 Optimizer: '+base+'\nKeep this window open while you use the optimizer. Ctrl+C to stop.')
 if(process.platform==='win32'&&!process.argv.includes('--no-browser')){
  const browser=spawn('explorer.exe',[base],{stdio:'ignore',detached:true})
  browser.on('error',()=>console.log('Open the link above in your browser.'));browser.unref()
 }
})
