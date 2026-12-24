const {chromium}=require('playwright');const path=require('path'),fs=require('fs');(async()=>{const b=await chromium.launch({args:['--disable-web-security','--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:1920,height:1080}});p.on('console',m=>console.log('C',m.text()));p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+path.resolve('render/index.html'));await p.evaluate(()=>document.fonts.ready);
const [s,T,h]=await p.evaluate(()=>[window.SFX,window.TOTAL,SHOTS.map(s=>[typeof s.at==='string'?s.at:'end',+s.t.toFixed(2),+(s.e-s.t).toFixed(2)])]);fs.writeFileSync('sfx_events.json',JSON.stringify(s));fs.writeFileSync('shots.json',JSON.stringify(h));console.log('total',T.toFixed(1),'shots',h.length,'sfx',s.length);console.log(h.map(x=>x.join(':')).join(' '));
const ts=process.argv.slice(2);for(const t of ts){await p.evaluate(t=>render(t),+t);await p.screenshot({path:`snap/${t}.jpg`,type:'jpeg',quality:82})}
await b.close()})();
