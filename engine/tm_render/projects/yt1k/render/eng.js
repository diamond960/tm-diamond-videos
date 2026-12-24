const TL=TLD,SEN=TL.sentences,DUR=TL.duration,TAIL=8.5,END=DUR+TAIL;
const $=s=>document.querySelector(s),cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lp=(a,b,x)=>a+(b-a)*x;
const eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},eb=x=>{x=cl(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const T=s=>{if(!isNaN(s))return +s;const m=/^(\w+?)([+-][\d.]+)?$/.exec(s);const q=CUED[m[1]];if(!q){console.log('NOCUE',s);return 0}const c=SEN[q[0]].caps[q[1]];if(!c){console.log('NOCAP',s);return 0}return c.start+(m[2]?parseFloat(m[2]):0)};
const SFX=[],sfx=(t,k,g=1)=>{if(t>=0&&t<END)SFX.push({t:+t.toFixed(3),k,g})};
const SHOTS=[];
function A(c,fx,style,html,cls='',ex=''){return `<div class="a ${cls}" data-c="${c}" data-fx="${fx}" style="${style}" ${ex}>${html}</div>`}
function SH(at,bg,pres,html,o={}){SHOTS.push({at,bg,pres,html,o})}
const web=(img,extra='',imgs='')=>`<div class="persp"><div class="web"><img class="pg" src="cap/${img}.jpg">${imgs}${extra}</div></div>`;
const HL=(c,x,y,w,h)=>`<div class="hl a" data-c="${c}" data-fx="wipe" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></div>`;
const BR=(id,sh='shade')=>`<canvas class="br" data-br="${id}" width="1600" height="900"></canvas><div class="${sh}"></div>`;
const img={};
SCENES();
const root=$('#shots');
SHOTS.forEach((s,i)=>{const d=document.createElement('div');d.className='sh '+s.bg;d.innerHTML=`<div class="bgx"></div><div class="cam">${s.html}</div><div class="vig"></div>`+(s.o.src?`<div class="src">${s.o.src}</div>`:'');root.appendChild(d);s.el=d;s.cam=d.querySelector('.cam');s.bgx=d.querySelector('.bgx');s.t=i?Math.max(0,T(s.at)-0.1):-1;
 s.as=[...d.querySelectorAll('.a')].map(e=>({e,t:T(e.dataset.c),fx:e.dataset.fx,out:e.dataset.out?T(e.dataset.out):1e9,rot:+(e.dataset.rot||0),n:e.dataset.n?e.dataset.n.split(',').map(Number):null,ty:e.dataset.type,tyd:+(e.dataset.td||0),k:e.dataset.k?T(e.dataset.k):null,fl:+(e.dataset.fl||0),q:e.dataset.q}));
 s.web=d.querySelector('.web');s.br=d.querySelector('canvas.br');
 s.as.forEach(a=>{if(a.ty!==undefined){a.e.textContent='';const n=a.ty.length,D=a.tyd||n*.05;for(let j=0;j<n;j++)sfx(a.t+D*j/n,'key',.5)}
  if(a.q!==undefined)return;const f=a.fx;if(a.t<s.t-.3)return;sfx(a.t,f==='pop'?'popup':f==='stamp'?'damage-thud':f==='wipe'?'hover-tick':f==='drop'?'land':'none',f==='stamp'?.8:f==='pop'?.4:.45);if(a.k!==null)sfx(a.k,'cancel',.5)});
 if(i){const tr=s.o.tr||'cut';sfx(s.t,tr==='whip'||tr==='up'?'dash':tr==='flash'?'charge-tail':tr==='zoom'?'whoosh':'none',.5)}
 (s.o.sf||[]).forEach(([c,k,g])=>sfx(T(c),k,g||.7));});
SHOTS.forEach((s,i)=>{s.e=i<SHOTS.length-1?SHOTS[i+1].t:END+1;if(s.e<s.t)console.log('ORDER',s.at)});
SFX.sort((a,b)=>a.t-b.t);window.SFX=SFX.filter(x=>x.k!=='none');
// captions
const LINES=[];SEN.forEach((q,si)=>{let cur=[],n=0;const fl=()=>{if(cur.length)LINES.push({w:cur,a:cur[0].start,b:cur[cur.length-1].end});cur=[];n=0};
 q.caps.forEach((c,j)=>{cur.push({...c,y:YD[si][j]});n+=c.text.length+1;if(/[.?!]$/.test(c.text)&&n>10||/[,:]$/.test(c.text)&&n>22)fl()});fl()});
{const O=[];LINES.forEach(l=>{const L=l.w.reduce((s,w)=>s+w.text.length+1,0),k=Math.ceil(L/38);let w=l.w,i=0;for(let q=0;q<k;q++){const g=[];let n=0;while(i<w.length&&(q===k-1||n+w[i].text.length/2<L*(q+1)/k-L*q/k)){n+=w[i].text.length+1;g.push(w[i++])}if(g.length)O.push({w:g,a:g[0].start,b:g[g.length-1].end})}});LINES.length=0;LINES.push(...O)}
LINES.forEach((l,i)=>{const nx=LINES[i+1];l.e=nx?Math.min(nx.a-.02,l.b+.6):l.b+.6});let lastL=-1;
// presenter
CH.build($('#pres'));
const PP={R:[1545,560,.72],L:[385,560,.72],C:[960,500,.9],CU:[960,470,1.28],RC:[1420,500,1.05],S:[1660,690,.5],pip:[116,118,.40]};
const PO=['explain','point_screen','rest','explain','open_hi','rest','thumbs','explain','point_screen'],FA=['smile','neutral','excited','neutral','smile','serious'];
const PEV=[];SEN.forEach((q,i)=>{PEV.push({t:q.start-.1,p:PO[i%9],f:FA[i%6]});if(q.end-q.start>2.6)PEV.push({t:q.start+1.7,p:'rest'})});
(window.POSE||[]).forEach(([c,p,f,d])=>{const t=T(c)-.12,e=t+(d||2);for(let j=PEV.length-1;j>=0;j--)if(PEV[j].t>=t-.8&&PEV[j].t<e)PEV.splice(j,1);PEV.push({t,p,f},{t:e,p:'rest'})});PEV.sort((a,b)=>a.t-b.t);
function pst(t){let p='rest',pv='rest',f='smile',tp=-9;for(const e of PEV){if(e.t>t)break;if(e.p!==p){pv=p;p=e.p;tp=e.t}if(e.f)f=e.f}const m=FEATD.m[Math.floor(t*FEATD.fps)]||0;return{t,pose:p,prev:pv,k:eio((t-tp)/.32),face:f,m}}
// web camera
function webcam(s,t){const K=s.o.web;let a=K[0],r=[...K[0]];for(let i=1;i<K.length;i++){const k=K[i],tt=T(k[0]);if(t<tt)break;const e=eio((t-tt)/(k[6]||.9));r=[0,lp(r[1],k[1],e),lp(r[2],k[2],e),Math.exp(lp(Math.log(r[3]),Math.log(k[3]),e)),lp(r[4]||0,k[4]||0,e),lp(r[5]||0,k[5]||0,e)]}
 const dt=t-s.t,z=r[3]*1.2*(1+.008*dt),x=960-r[1]*z,y=540-r[2]*z;s.web.style.transform=`translate(960px,540px) rotateY(${(r[4]||0)+Math.sin(dt*.5)*.5}deg) rotateX(${r[5]||0}deg) translate(-960px,-540px) translate(${x}px,${y}px) scale(${z})`}
const cache={};async function frame(id,n){const k=id+'/'+n;if(!cache[k]){const im=new Image();im.src='../../br/f/'+id+'/'+String(n).padStart(3,'0')+'.jpg';cache[k]=im.decode().then(()=>im).catch(()=>null);const ks=Object.keys(cache);if(ks.length>40)delete cache[ks[0]]}return cache[k]}
const fmt=n=>Math.round(n).toLocaleString('en-US');
async function draw(s,t,main){const st=s.el.style;st.display='block';const dt=t-s.t,D=Math.min(s.e,END)-s.t;
 let z=1+.035*cl(dt/Math.max(D,4));(s.o.punch||[]).forEach(c=>{const q=t-T(c);if(q>0)z+=.05*eo(q/.35)});if(s.web)z=1;
 s.cam.style.transform=`scale(${z})`;s.bgx.style.transform=`translate(${Math.sin(t*.35)*28}px,${Math.cos(t*.28)*22}px)`;
 if(s.web)webcam(s,t);
 if(s.br){const id=s.br.dataset.br,n=BRN[id],f=Math.floor(Math.max(0,dt+ (s.o.b0||0))*30*(s.o.bs||1));const p=Math.floor(f/(n-1))%2?(n-1)-f%(n-1):f%(n-1);const im=await frame(id,p+1);if(im)s.br.getContext('2d').drawImage(im,0,0,1600,900)}
 for(const a of s.as){const q=t-a.t,E=a.e;if(q<0){E.style.opacity=0;continue}let o=1,tf='';const k=eo(q/.42),f=a.fx;E.style.clipPath='';
  if(f==='up'){tf=`translateY(${(1-k)*70}px)`;o=k}else if(f==='left'){tf=`translateX(${(k-1)*160}px)`;o=k}else if(f==='right'){tf=`translateX(${(1-k)*160}px)`;o=k}
  else if(f==='pop'){tf=`scale(${.55+.45*eb(q/.36)})`;o=cl(q/.12)}else if(f==='stamp'){const g=eo(q/.2);tf=`scale(${2-g})`;o=cl(q/.1);if(q>.2&&q<.42)tf+=` translate(${Math.sin(q*90)*7*(1-(q-.2)/.22)}px,0)`}
  else if(f==='wipe'){E.style.clipPath=`inset(-20px ${(1-eio(q/.4))*100}% -20px -20px)`}else if(f==='drop'){tf=`translateY(${(1-eb(q/.5))*-500}px)`;o=cl(q/.1)}else if(f==='fade')o=k;
  if(a.fl)tf+=` translateY(${Math.sin(t*1.4+a.t)*a.fl}px)`;if(a.rot)tf+=` rotate(${a.rot}deg)`;
  if(t>a.out){const u=eio((t-a.out)/.3);o*=1-u;tf+=` translateY(${-60*u}px)`}
  E.style.opacity=o;E.style.transform=tf;
  if(a.n){const g=eo(q/(a.n[2]||1));E.textContent=(E.dataset.pre||'')+fmt(lp(a.n[0],a.n[1],g))+(E.dataset.suf||'')}
  if(a.ty!==undefined){const D2=a.tyd||a.ty.length*.05;const m=Math.floor(cl(q/D2)*a.ty.length);E.textContent=a.ty.slice(0,m)+(q<D2+.6&&Math.floor(q*3)%2===0?'|':'')}
  if(a.k!==null)E.style.setProperty('--k',eio((t-a.k)/.3))}
 if(s.o.upd)s.o.upd(t,s.el,s)}
let shown=[];
window.render=async t=>{let i=0;while(i<SHOTS.length-1&&SHOTS[i+1].t<=t)i++;const s=SHOTS[i],P=SHOTS[i-1],tr=s.o.tr||'cut',TD=.3,q=(t-s.t)/TD;
 shown.forEach(x=>{if(x!==s)x.el.style.display='none'});shown=[s];s.el.style.transform='';s.el.style.filter='';s.el.style.opacity=1;s.el.style.zIndex=2;
 await draw(s,t,1);let fl=0;
 if(i&&q<1&&tr!=='cut'){const e=eio(q);if(tr==='flash'){fl=.85*(1-q)*(1-q)}else{P.el.style.zIndex=1;P.el.style.opacity=1;await draw(P,t,0);shown.push(P);const bl=Math.sin(Math.PI*q)*9;
  if(tr==='whip'){s.el.style.transform=`translateX(${(1-e)*1920}px)`;P.el.style.transform=`translateX(${-e*1920}px)`;s.el.style.filter=P.el.style.filter=`blur(${bl}px)`}
  if(tr==='up'){s.el.style.transform=`translateY(${(1-e)*1080}px)`;P.el.style.transform=`translateY(${-e*500}px)`}
  if(tr==='zoom'){s.el.style.transform=`scale(${1.3-.3*eo(q)})`;s.el.style.opacity=cl(q*1.6);P.el.style.transform=`scale(${1+.35*e})`}}}
 $('#fl').style.opacity=fl;
 // presenter
 const pip=s.pres==='pip',w=$('#pw');w.className=pip?'pip':'';let a=PP[s.pres],b=a;if(P&&P.pres!=='pip'&&!pip){b=PP[P.pres]}const e=eb((t-s.t)/.42);let X=lp(b[0],a[0],e),Y=lp(b[1],a[1],e),Z=lp(b[2],a[2],e);if(P&&P.pres==='pip'&&!pip)Y+=(1-eo((t-s.t)/.35))*700;
 if(!pip){Z*=1+.018*cl((t-s.t)/6);(s.o.punch||[]).forEach(c=>{const g=t-T(c);if(g>0)Z*=1+.07*eo(g/.3)})}
 w.style.transform=pip&&P&&P.pres!=='pip'?`scale(${eb((t-s.t)/.35)})`:'';
 const hide=t>DUR+.5;w.style.opacity=hide?1-cl((t-DUR-.5)/.3):1;
 $('#pres').style.transform=`translate(${X-540*Z}px,${Y-1140*Z}px) scale(${Z})`;{const ps=pst(t);if(s.pres==='C'||s.pres==='CU'||s.pres==='L'){const M=x=>/point|thumb|one|two|three|four|five|open_hi/.test(x)?'explain':x;ps.pose=M(ps.pose);ps.prev=M(ps.prev)}CH.update(ps)};
 // captions
 let l=-1;for(let j=0;j<LINES.length;j++)if(t>=LINES[j].a-.03&&t<LINES[j].e){l=j}const c=$('#cap');if(l<0||s.o.nocap){c.style.opacity=0}else{c.style.opacity=1;if(l!==lastL){c.innerHTML='<span class="l">'+LINES[l].w.map(w=>`<u class="${w.y?'y':''}">${w.text}</u>`).join('')+'</span>';lastL=l}
  [...c.querySelectorAll('u')].forEach((u,j)=>{const on=t>=LINES[l].w[j].start-.04;u.className=(LINES[l].w[j].y?'y ':'')+(on?'on':'')});c.style.transform=`translateY(${(1-eo((t-LINES[l].a+.03)/.15))*14}px)`}
 // tracker
 let dn=0;for(let d=1;d<=7;d++)if(t>=T('d'+d)+1.8)dn=d;const k=$('#trk');const E2=T('z1');k.style.opacity=dn&&t<E2&&!s.o.notrk?1:0;if(dn){k.firstChild.textContent='DAY '+dn+' / 7';[...k.querySelectorAll('u')].forEach((u,j)=>{const a=T('d'+(j+1)),b=j<6?T('d'+(j+2)):E2;u.style.width=cl((t-a)/(b-a))*100+'%'})}
};
window.TOTAL=END;
