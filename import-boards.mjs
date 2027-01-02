import { appendFile,writeFile } from 'node:fs/promises'
import { createInterface } from 'node:readline/promises'
import { pathToFileURL } from 'node:url'
import { profileData,boardData } from './worker/worker.mjs'

// The board order, lengths and row-major numbering form the arm1 link format.
const sizes={Nezekan:11,Zikel:11,Vaizel:11,Triniel:13,Azphel:15,Ariel:15,Marchutan:15}
const counts={11:88,13:116,15:152}
function check(v,reason='Incompatible Armory data'){if(!v)throw Error(reason)}
export function characterRef(link){
 const u=new URL(link.trim())
 const p=u.pathname.match(/\/characters\/(\d{1,6})\/([^/]+)\/?$/)
 const region=u.searchParams.get('region')
 check(u.origin==='https://aion2.plaync.com'&&p&&['eu','naw','nae','as','la'].includes(region),'Please supply a Global character URL including its region.')
 let id=decodeURIComponent(p[2])
 if(id.includes('%'))id=decodeURIComponent(id)
 check(/^[-_A-Za-z0-9+/=]{8,180}$/.test(id))
 return {region,serverId:p[1],characterId:id,lang:'en-US'}
}
function opened(meta,raw){
 const side=sizes[meta.name],middle=Math.floor(side/2)
 const nodes=raw.nodeList.filter(n=>n.type!=='None')
 const roots=nodes.filter(n=>n.type==='Start')
 check(nodes.length===counts[side]+1&&roots.length===1)
 const root=roots[0],seen=new Set(),ids=[]
 for(const n of nodes){
  const r=n.row-root.row+middle,c=n.col-root.col+middle
  check(Number(n.boardId)===Number(meta.id)&&Number.isInteger(r)&&Number.isInteger(c)&&r>=0&&c>=0&&r<side&&c<side)
  const id=r+','+c
  check(!seen.has(id));seen.add(id)
  if(n===root)continue
  check([true,false,1,0].includes(n.open))
  if(n.open)ids.push(id)
 }
 check(ids.length===Number(meta.openNodeCount),'Inconsistent count on '+meta.name+'. Try again.')
 return ids.sort()
}
export async function collect(link){
 const args=characterRef(link),info=await profileData(args)
 const className=info.profile.className
 check(/^[A-Za-z]{3,20}$/.test(className))
 const queue=Object.keys(sizes),boards={}
 async function next(){
  while(queue.length){
   const b=queue.shift(),meta=info.daevanion.boardList.find(m=>m.name===b)
   check(meta&&Number.isInteger(meta.id),'Missing '+b+' board.')
   const raw=await boardData({...args,boardId:meta.id})
   boards[b]=opened(meta,raw)
  }
 }
 await Promise.all([next(),next()])
 return {format:'AION2-Boards-1',className,boards}
}
export function armCode(data){
 const bytes=Buffer.alloc(Math.ceil(Object.values(sizes).reduce((sum,n)=>sum+n*n,0)/8))
 let offset=0
 for(const [b,size] of Object.entries(sizes)){
  for(const id of data.boards[b]){
   const [r,c]=id.split(',').map(Number),i=offset+r*size+c
   bytes[i>>3]|=1<<(i%8)
  }
  offset+=size*size
 }
 return 'arm1='+data.className+'.'+bytes.subarray(0,Math.ceil(offset/8)).toString('base64url')
}
async function main(){
 let link=process.env.ARMORY_URL
 if(!link&&!process.env.GITHUB_ACTIONS){
  const io=createInterface({input:process.stdin,output:process.stdout})
  try{link=await io.question('AION 2 Global profile URL: ')}finally{io.close()}
 }
 check(link,'Set the ARMORY_URL secret or supply a public character URL.')
 const snapshot=await collect(link)
 const code=armCode(snapshot)
 if(process.env.GITHUB_ACTIONS){
  const [owner,repo]=process.env.GITHUB_REPOSITORY.split('/')
  const domain=owner.toLowerCase()+'.github.io'
  const url=new URL(process.env.OPTIMIZER_URL||('https://'+domain+'/'+(repo.toLowerCase()===domain?'':repo+'/')))
  check(url.protocol==='https:'&&!url.username&&!url.password&&!/[()<>]/.test(url.href),'Check OPTIMIZER_URL.')
  url.hash=code
  await appendFile(process.env.GITHUB_STEP_SUMMARY,'## '+snapshot.className+' · 7/7 boards\n\n[Open all seven boards in the optimizer]('+url.href+')\n\nIf Pages uses a different address, paste this code in **Import character** and press Enter.\n\n```text\n'+code+'\n```\n')
 }else{
  const path='AION2-Boards-'+Date.now()+'.json'
  await writeFile(path,JSON.stringify(snapshot),{flag:'wx'})
  console.log('7/7 boards saved to '+path+'\nPaste this code in Import character and press Enter:\n'+code)
 }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 main().catch(e=>{console.error(e.message==='Invalid URL'?'Invalid profile or optimizer URL.':e.message);process.exitCode=1})
}
