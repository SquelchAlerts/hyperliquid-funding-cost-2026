// Downloads 2026 hourly funding rates from Hyperliquid (public API), paced gently
const fs=require('fs');const COINS=['BTC','ETH','SOL','HYPE','XRP','DOGE','ZEC','SUI','BNB','LINK'];
const post=async b=>{for(let i=0;i<8;i++){try{const r=await fetch('https://api.hyperliquid.xyz/info',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b),signal:AbortSignal.timeout(20000)});if(r.ok)return r.json();console.log('http',r.status)}catch(e){console.log(e.name)}await new Promise(r=>setTimeout(r,15000*(i+1)))}throw Error('gave up')};
(async()=>{const END=Math.floor(Date.now()/36e5)*36e5;for(const c of COINS){const f=`raw_${c}.json`;if(fs.existsSync(f))continue;let s=Date.UTC(2026,0,1),out=[];while(s<END){const a=await post({type:'fundingHistory',coin:c,startTime:s,endTime:END});await new Promise(r=>setTimeout(r,4500));if(!a.length)break;out.push(...a.map(x=>[x.time,+x.fundingRate]));s=a[a.length-1].time+1;}
fs.writeFileSync(f,JSON.stringify(out));console.log(c,out.length,new Date(out[0][0]).toISOString(),new Date(out.at(-1)[0]).toISOString())}
console.log('DONE')})();
