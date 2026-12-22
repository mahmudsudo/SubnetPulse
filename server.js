import http from "node:http";
const port=Number(process.env.PORT||3000);
const demo=[
 {netuid:1,name:"Apex",symbol:"TAO",status:"demo",emission:"—",validators:null,miners:null,updated_at:null},
 {netuid: subnet=>subnet,name:"Text Prompting",symbol:"",status:"demo",emission:"—",validators:null,miners:null,updated_at:null}
].slice(0,1);
const send=(res,status,data)=>{res.writeHead(status,{"content-type":"application/json","cache-control":"no-store","access-control-allow-origin":process.env.ALLOWED_ORIGIN||"*"});res.end(JSON.stringify(data));};
async function fetchSubnets(){
 const base=process.env.SUBNET_PROVIDER_URL;
 if(!base) return {source:"demo",live:false,notice:"Configure SUBNET_PROVIDER_URL and optional SUBNET_PROVIDER_TOKEN for live subnet metrics.",subnets:demo};
 const headers={"accept":"application/json"}; if(process.env.SUBNET_PROVIDER_TOKEN)headers.authorization="Bearer "+process.env.SUBNET_PROVIDER_TOKEN;
 const r=await fetch(base,{headers,signal:AbortSignal.timeout(8000)}); if(!r.ok)throw new Error("Provider returned HTTP "+r.status);
 const payload=await r.json(); const list=Array.isArray(payload)?payload:(payload.subnets||payload.data||[]);
 return {source:new URL(base).host,live:true,subnets:list.map(x=>({netuid:x.netuid??x.id,name:x.name??x.subnet_name??"Subnet",symbol:x.symbol??"",status:"live",emission:x.emission??x.emission_rate??null,validators:x.validators??x.validator_count??null,miners:x.miners??x.miner_count??null,updated_at:x.updated_at??new Date().toISOString()}))};
}
const server=http.createServer(async(req,res)=>{
 const u=new URL(req.url,"http://localhost");
 if(req.method==="GET"&&u.pathname==="/health")return send(res,200,{ok:true,service:"subnetpulse"});
 if(req.method==="GET"&&u.pathname==="/api/subnets"){try{return send(res,200,await fetchSubnets())}catch(e){return send(res,502,{error:"subnet provider unavailable",detail:e.message,live:false})}}
 if(req.method==="GET"&&u.pathname==="/")return send(res,200,{service:"SubnetPulse",api:"/api/subnets",health:"/health"});
 send(res,404,{error:"not found"});
});
server.listen(port,"0.0.0.0",()=>console.log("SubnetPulse listening on",port));
