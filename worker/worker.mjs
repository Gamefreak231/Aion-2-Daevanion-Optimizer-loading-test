// Cloudflare Worker. Set SITE_ORIGIN to the GitHub Pages origin, without the repo path.
const regions=['eu','nae','naw','la','as']
const pools=['Nezekan','Zikel','Vaizel','Triniel','Ariel','Azphel','Marchutan']
async function upstream(path,params){
 const url=new URL(path)
 url.search=new URLSearchParams(params)
 const res=await fetch(url,{headers:{Accept:'application/json'},redirect:'manual',signal:AbortSignal.timeout(14000)})
 if(!res.ok)throw Error('Armory request failed ('+res.status+').')
 return res.json()
}
export default {async fetch(request,env){
 const origin=request.headers.get('Origin')
 if(!origin||origin!==env.SITE_ORIGIN||request.method!=='GET')return new Response('Not allowed',{status:403})
 const send=(data,status=200)=>Response.json(data,{status,headers:{
  'Access-Control-Allow-Origin':origin,'Vary':'Origin','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'
 }})
 const {pathname,searchParams:p}=new URL(request.url)
 const bad=()=>send({error:'Invalid Armory request.'},400)
 const region=p.get('region'),serverId=p.get('serverId'),characterId=p.get('characterId')
 if(!regions.includes(region))return bad()
 try{
  if(pathname==='/search'){
   const keyword=(p.get('keyword')||'').trim()
   if(!keyword||keyword.length>40||serverId&&!/^\d{1,6}$/.test(serverId))return bad()
   const data=await upstream('https://api-search.plaync.com/aion2global/search/v2/character',
    {region,localeInfo:'en-US',keyword,...(serverId?{serverId}:{}),page:1,size:20})
   if(!Array.isArray(data.list))throw Error('Search unavailable.')
   return send({list:data.list.slice(0,20).map(({name,serverName,serverId,characterId,level,profileImageUrl})=>({
    name:name.replace(/<[^>]*>/g,''),serverName,serverId,profileImageUrl,characterId:decodeURIComponent(characterId),level
   }))})
  }
  if(!/^\d{1,6}$/.test(serverId||'')||!/^[-_a-zA-Z0-9+/=]{8,180}$/.test(characterId||''))return bad()
  const args={region,lang:'en-US',serverId,characterId}
  if(pathname==='/profile')return send(await profileData(args))
  const boardId=p.get('boardId')
  if(pathname!=='/board'||!/^\d{1,5}$/.test(boardId||''))return bad()
  return send(await boardData({...args,boardId}))
 }catch{return send({error:'Armory unavailable or character not public. Try again later.'},502)}
}}

export async function profileData(args){
 const d=await upstream('https://aion2.plaync.com/api/character/info',args)
 const {characterName,className,serverName}=d.profile
 return {profile:{characterName,className,serverName},daevanion:{boardList:d.daevanion.boardList
  .filter(b=>pools.includes(b.name)).map(({id,name,openNodeCount})=>({id,name,openNodeCount}))}}
}
export async function boardData(args){
 const d=await upstream('https://aion2.plaync.com/api/character/daevanion/detail',args)
 return {nodeList:d.nodeList.map(({row,col,open,type,grade,boardId})=>({row,col,open,type,grade,boardId}))}
}
