{
const DEMO=__DEMO__;
const $=i=>document.getElementById(i),R=n=>(n<0?'-R':'R')+Math.abs(n).toLocaleString('en-ZA').replace(/,/g,' ');
const hm=t=>new Date(t).toLocaleTimeString('en-ZA',{hour:'2-digit',minute:'2-digit',hour12:false});
const svg=x=>`<svg viewBox="0 0 100 100" aria-hidden="true">${x}</svg>`;
const pizza=(a,b)=>svg(`<circle cx="50" cy="50" r="46" fill="#c9782b"/><circle cx="50" cy="50" r="38" fill="#ffd166"/><g fill="${a}"><circle cx="35" cy="36" r="8"/><circle cx="62" cy="32" r="8"/><circle cx="68" cy="58" r="8"/><circle cx="42" cy="64" r="8"/></g>${b?`<g fill="${b}"><circle cx="50" cy="48" r="6"/><circle cx="28" cy="54" r="5"/><circle cx="58" cy="74" r="5"/><circle cx="50" cy="22" r="5"/></g>`:''}<path d="M50 4v92M4 50h92" stroke="#c9782b" stroke-width="2"/>`);
const can=svg('<path d="M32 10h36l6 9v66l-6 9H32l-6-9V19z" fill="#ccd9e7"/><path d="M26 27h48v50H26z" fill="#fff"/><path d="M26 62l48-24v20L26 77z" fill="#99b3ce"/><path d="M64 10h4l6 9v66l-6 9h-4z" fill="#0a2340" opacity=".2"/>');
const bottle=svg('<path d="M42 4h16v11H42z" fill="#fff"/><path d="M43 17h14c0 11 11 12 11 25v46q0 8-8 8H40q-8 0-8-8V42c0-13 11-14 11-25z" fill="#d8f1fc"/><path d="M32 50h36v22H32z" fill="#fff"/><path d="M61 30c4 4 7 7 7 12v46q0 8-8 8h-3z" fill="#004185" opacity=".18"/>');
const tint={White:'#fff',Navy:'#1c2b4a',Burgundy:'#6b1a2b'};
const wearArt=(k,c)=>svg({
 tee:`<path d="M34 12q16 14 32 0l28 16-11 21-12-6v49H29V43l-12 6L6 28z" fill="${tint[c]}" stroke="#99b3ce" stroke-width="1.5"/><path d="M34 12q16 14 32 0" fill="none" stroke="#99b3ce" stroke-width="3"/>`,
 hoodie:`<path d="M34 16L10 30 4 80h15l5-24v36h52V56l5 24h15L90 30 66 16z" fill="${tint[c]}" stroke="#99b3ce" stroke-width="1.5"/><path d="M34 16q16-14 32 0-2 18-16 22-14-4-16-22z" fill="${tint[c]}" stroke="#99b3ce" stroke-width="2"/><path d="M34 66h32l6 16H28z" fill="none" stroke="#99b3ce" stroke-width="1.5"/>`,
 cap:`<path d="M14 62q0-38 36-38t36 38z" fill="${tint[c]}" stroke="#99b3ce" stroke-width="1.5"/><path d="M8 62h78q10 4 8 14-42-10-86-2z" fill="${tint[c]}" stroke="#99b3ce" stroke-width="1.5"/>`}[k]);
const snap=(draw,f)=>`<div class="ph">${draw}<img src="img/${f}.jpg" alt="" onload="this.previousElementSibling.remove()" onerror="this.remove()"></div>`;
const food=[
 {id:'bbq',n:'BBQ Chicken',p:70,c:'#da251b',a:snap(pizza('#f3e3c3','#7a3b12'),'bbq')},
 {id:'pine',n:'BBQ Chicken & Pineapple',p:70,c:'#da251b',a:snap(pizza('#f3e3c3','#fff04a'),'pine')},
 {id:'meaty',n:'Meaty',p:70,c:'#da251b',a:snap(pizza('#7a3b12','#e8837a'),'meaty')},
 {id:'pep',n:'Pepperoni',p:70,c:'#da251b',a:snap(pizza('#b3170f'),'pep')},
 {id:'switch',n:'Switch cool drink',p:15,c:'#243e7b',a:snap(can,'switch')},
 {id:'water',n:"Roman's water",p:15,c:'#193f80',a:snap(bottle,'water')},
 {id:'pepsi',n:'Pepsi 330 ml',p:10,c:'#193f80',a:snap(can,'pepsi')}];
const PHOTO='https://knead.romanspizza.co.za/wp-content/uploads/2026/10/',SIZES=['S','M','L','XL','XXL'];
const wear=[
 ['tee-run-w','Running Man','tee','White','tee-runningman-white-front-891x1024.webp'],
 ['tee-stack-w','Stack A Friend','tee','White','tee-stackman-white-front.webp'],
 ['tee-dj-w','Romaneer DJ','tee','White','tee-dj-white-front.webp'],
 ['tee-hands-w','Hands Of The Slice','tee','White','tee-hands-white-front.webp'],
 ['tee-chow-n','Chow Down','tee','Navy','tee-chowdown-navy-front-891x1024.webp'],
 ['tee-hands-n','Hands Of The Slice','tee','Navy','tee-hands-navy-front.webp'],
 ['tee-hands-b','Hands Of The Slice','tee','Burgundy','tee-hands-burgundy-front-891x1024.webp'],
 ['tee-stack-b','Stack A Friend','tee','Burgundy','tee-stackafriend-burgundy-front.webp'],
 ['hood-dj-n','Romaneer DJ','hoodie','Navy','hoodie-romaneerdj-navy-front-v2-891x1024.webp'],
 ['hood-run-b','Running Man','hoodie','Burgundy','hoodie-burgundy-front-891x1024.webp'],
 ['cap-n','Chow Down','cap','Navy','cap-navy-front-891x1024.webp'],
 ['cap-b','Chow Down','cap','Burgundy','cap-burgundy-front-891x1024.webp']
].map(([id,n,k,c,f])=>({id,n:`${n} ${k}, ${c.toLowerCase()}`,p:{tee:399,hoodie:899,cap:295}[k],s:k!=='cap',w:1,a:`<div class="pic">${wearArt(k,c)}${DEMO?'':`<img src="${PHOTO+f}" alt="" onload="this.previousElementSibling.remove()" onerror="this.remove()">`}</div>`}));
const tills=[1,2,3,4].map(n=>({k:'food'+n,n:'Food till '+n,m:food})).concat([{k:'wear',n:'RP Knead till 1',m:wear},{k:'wear2',n:'RP Knead till 2',m:wear}]);
const KEY=DEMO?'makarapa-till-v3':'makarapa-till-live';
const fresh0=()=>({float:'',counted:'',cart:{},sales:[]});
// a cart or sale line is keyed by item id, or item id|size
const item=(m,key)=>m.find(x=>x.id===key.split('|')[0]),label=(m,key)=>item(m,key).n+(key.includes('|')?', '+key.split('|')[1]:'');
const worth=(m,it)=>Object.keys(it).reduce((a,k)=>a+it[k]*item(m,k).p,0);
const sample=i=>{const m=tills[i].m,now=Date.now(),w=m===wear;return{sample:1,float:500,counted:'',cart:i?{}:{bbq:1,pep:1,switch:1},sales:[...Array(w?9:24)].map((_,j)=>{const it={};
 if(w){const x=m[(j*5+2)%12];it[x.id+(x.s?'|'+SIZES[j%5]:'')]=1}
 else{const a=(j+i)%5;if(a<4)it[m[(j*3+i)%4].id]=1+(j+i)%3;if(a!==1)it[m[4+(j*2+i)%3].id]=1+j%2}
 return{id:'s'+i+'-'+j,t:now-(24-j)*240000,items:it,total:worth(m,it),pay:(j*3+i)%7<4?'cash':'card'}})}};
let S,view='sell',gave=0,fresh=true,arm='',pick='',bad=false,offline='';
const T=()=>tills[S.till],D=()=>S.d[T().k],due=()=>worth(T().m,D().cart),ok=l=>l.filter(x=>!x.void);
const f=(l,p)=>ok(l).filter(x=>!p||x.pay===p).reduce((a,x)=>a+x.total,0);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));bad=false}catch(e){bad=true}};
const show=v=>{view=v;arm='';pick='';for(const i of['setup','sell','money','cardpay','up','all'])$(i).hidden=i!==v;draw();scrollTo(0,0)};
const sold=(m,l)=>m.map(x=>{let q=0;const z={};for(const y of ok(l))for(const k in y.items)if(k.split('|')[0]===x.id){q+=y.items[k];const b=k.split('|')[1];if(b)z[b]=(z[b]||0)+y.items[k]}return{n:x.n,q,v:q*x.p,z:SIZES.filter(b=>z[b]).map(b=>b+' '+z[b]).join(', ')}});
const table=(r,b,t)=>{$(b).innerHTML=r.map(x=>`<tr><td>${x.n}${x.z?`<br><small>${x.z}</small>`:''}</td><td>${x.q}</td><td>${R(x.v)}</td></tr>`).join('');$(t).innerHTML=`<tr><td>Total</td><td>${r.reduce((a,x)=>a+x.q,0)}</td><td>${R(r.reduce((a,x)=>a+x.v,0))}</td></tr>`};
let tiled='',live=null,liveAt=0,busy=false,setupMsg='',lastPing=0;
const API='https://sxbjegdzlppfxmlwavpq.supabase.co/rest/v1/rpc/',PUB='sb_publishable_KImm54sntnYerZ3CPNu4iQ_FcE1ittp';
const GO=Date.parse('2026-12-28T12:00:00+02:00'); // test sales before this drop off the dashboard on the day
const rpc=async(fn,body)=>{const c=new AbortController(),z=setTimeout(()=>c.abort(),15000);try{const q=await fetch(API+fn,{method:'POST',signal:c.signal,headers:{'Content-Type':'application/json',apikey:PUB},body:JSON.stringify(body)});const j=await q.json().catch(()=>null);if(!q.ok){const e=Error(j&&j.message||'HTTP '+q.status);e.code=j&&j.code;throw e}return j}finally{clearTimeout(z)}};
const books=()=>[...tills.map(t=>[t.k,S.d[t.k].sales]),...S.closed.map(c=>[c.k,c.sales])];
const waiting=l=>l.filter(x=>!x.sent||(x.void&&!x.vsent));
const pending=()=>books().reduce((a,b)=>a+waiting(b[1]).length,0);
// Every sale is saved on the tablet first; this sends whatever the dashboard has not confirmed yet.
async function sync(){
 if(DEMO||busy||!S.code||S.dash||S.till<0)return;busy=true;
 try{
  for(const [k,l] of books())for(let w=waiting(l).slice(0,100);w.length;w=waiting(l).slice(0,100)){
   const rows=w.map(x=>({id:x.id,t:x.t,items:x.items,total:x.total,pay:x.pay,void:x.void||null}));
   await rpc('till_sync',{code:S.code,till_name:k,rows});
   w.forEach((x,i)=>{x.sent=1;if(rows[i].void)x.vsent=1});lastPing=Date.now();save();
  }
  if(Date.now()-lastPing>50000){await rpc('till_sync',{code:S.code,till_name:T().k,rows:[]});lastPing=Date.now()}
 }catch(e){}
 busy=false;note();
}
async function pull(){if(DEMO||!S.dash)return;try{live=await rpc('till_overview',{code:S.code,since:new Date(Date.now()>=GO?GO:0).toISOString()});liveAt=Date.now()}catch(e){}if(view==='all')draw()}
async function choose(v){
 const code=$('code').value.trim().toUpperCase();if(!code){setupMsg='Type the code first.';return draw()}
 setupMsg='Checking...';draw();
 try{
  if(v==='dash'){live=await rpc('till_overview',{code,since:new Date(Date.now()>=GO?GO:0).toISOString()});liveAt=Date.now();S.dash=1;S.till=-1}
  else{await rpc('till_sync',{code,till_name:tills[v].k,rows:[]});S.till=+v;S.dash=0}
  S.code=code;setupMsg='';show(v==='dash'?'all':'sell');
 }catch(e){setupMsg=e.code==='28000'?'That code is wrong for this choice. Check it and try again.':'Could not connect. Check the internet and try again.';draw()}
}
function note(){
 const n=DEMO||S.dash||S.till<0?0:pending();
 $('note').textContent=bad?'STOP: this tablet is not saving sales. Write them down and use another tablet.'
  :DEMO?'Mock-up. '+(view==='all'?'This is the screen on your phone. It adds up this device only, and past sales are examples.':D().sample?'Past sales are examples; close the till to clear them.':'')
  :view==='setup'?offline:S.dash?(liveAt?(Date.now()-liveAt>45000?'NOT LIVE. No connection since '+hm(liveAt)+'.':'Live. Updated '+hm(liveAt)+'.'):'Connecting...')+(Date.now()<GO?' Test sales show here until 12:00 on 28 December.':'')
  :offline+' '+(n?n+(n===1?' sale':' sales')+' waiting to send.':'Dashboard is up to date.');
 $('note').style.background=bad||(!DEMO&&S.dash&&liveAt&&Date.now()-liveAt>45000)?'#da251b':'';$('note').style.color=$('note').style.background?'#fff':'';
}
// both the mock-up and the live dashboard draw from this shape
const localData=()=>{const o={tills:{},items:{}};for(const t of tills){const l=S.d[t.k].sales,z=ok(l).slice(-1)[0];o.tills[t.k]={cash:f(l,'cash'),card:f(l,'card'),customers:ok(l).length,last_sale:z&&z.t,voids:l.length-ok(l).length};for(const x of ok(l))for(const k in x.items)o.items[k]=(o.items[k]||0)+x.items[k]}return o};
function overview(){
 const o=DEMO?localData():live;if(!o){$('hero').innerHTML='<p>Waiting for the first update<b>...</b></p>';return}
 const add=(l,k)=>l.reduce((a,t)=>a+o.tills[t.k][k],0),big=(l,x)=>[['Total',R(add(l,'cash')+add(l,'card'))],['Cash',R(add(l,'cash'))],['Card',R(add(l,'card'))],...x].map(y=>`<p>${y[0]}<b>${y[1]}</b></p>`).join('');
 $('hero').innerHTML=big(tills,[['Customers',add(tills,'customers')]]).replace('Total','Grand total');
 for(const [id,l,m,word] of[['f',tills.slice(0,4),food,'Pizzas'],['w',tills.slice(4),wear,'Items']]){
  const rows=sold(m,[{items:o.items}]),top=Math.max(1,...l.map(t=>o.tills[t.k].cash+o.tills[t.k].card));
  $(id+'sum').innerHTML=big(l,[[word+' sold',(id==='f'?rows.slice(0,4):rows).reduce((a,x)=>a+x.q,0)]]);
  $(id+'each').innerHTML=l.map(t=>{const d=o.tills[t.k],v=d.cash+d.card,seen=d.seen&&+new Date(d.seen),lost=!DEMO&&(!seen||liveAt-seen>180000);
   return`<${DEMO?'button':'div'} class="tl"${DEMO?` data-open="${tills.indexOf(t)}"`:''}><span>${t.n}<b>${R(v)}</b></span><i style="width:${v/top*100}%"></i><small>Cash ${R(d.cash)}, card ${R(d.card)}. ${d.last_sale?'Last sale '+hm(d.last_sale):'No sales yet'}.${d.voids?' Voids: '+d.voids+'.':''}${lost?` <strong>${seen?'No contact since '+hm(seen)+', total may be behind.':'Not connected yet.'}</strong>`:''}</small></${DEMO?'button':'div'}>`}).join('');
  table(id==='f'?rows:rows.filter(x=>x.q),id+'sold',id+'soldt');
 }
}
function draw(){
 save();
 note();
 $('swap').hidden=view==='setup';$('over').hidden=!DEMO||view==='all';$('till').hidden=!DEMO||view==='all';
 $('swap').textContent=!DEMO&&S.dash?(arm==='dash'?'Tap again to sign out':'Sign out'):view==='up'||view==='all'?'Back to till':'Cash up';
 if(view==='setup'){document.querySelector('h1').textContent='Makarapa Day till';$('smsg').textContent=setupMsg;$('pickt').innerHTML=tills.map((t,i)=>`<button class="${i<4?'red':'blue'}" data-set="${i}">${t.n}</button>`).join('')+'<button class="blue" data-set="dash">My dashboard</button>';return}
 if(view==='all'){document.querySelector('h1').textContent=DEMO?'Makarapa Day till':'Makarapa Day sales';overview();return}
 const d=D(),m=T().m,tot=due();$('till').value=S.till;
 document.querySelector('h1').textContent=DEMO?'Makarapa Day till':'Makarapa Day: '+T().n;
 if(view==='sell'){
  const key=T().k+pick;
  if(key!==tiled){tiled=key;$('tiles').innerHTML=pick?`<div class="sz"><h2>${item(m,pick).n}: which size?</h2><div>${SIZES.map(z=>`<button data-add="${pick}|${z}">${z}</button>`).join('')}</div><button class="back" data-back>Back to all items</button></div>`
   :m.map(x=>`<button class="tile${x.w?' w':x.p<20?' s':' z'}" data-${x.s?'pick':'add'}="${x.id}"${x.c?` style="background:${x.c}"`:''}>${x.a}<span>${x.n}</span><b>${R(x.p)}</b></button>`).join('')}
  $('lines').innerHTML=Object.keys(d.cart).map(k=>`<div class="ln"><span>${label(m,k)}</span><div><button data-less="${k}" aria-label="One less">−</button><i>${d.cart[k]}</i><button data-add="${k}" aria-label="One more">+</button></div><b>${R(d.cart[k]*item(m,k).p)}</b></div>`).join('')||'<p class="empty">Tap an item to start the sale.</p>';
  $('total').textContent=R(tot);$('cash').disabled=$('card').disabled=$('clear').disabled=!tot;
 }
 if(view==='money'){
  const c=gave-tot;$('mdue').textContent=R(tot);$('mgave').textContent=R(gave);
  $('mlab').textContent=c<0?'Still short':'Change due';$('mchange').textContent=R(Math.abs(c));
  $('duebox').classList.toggle('short',c<0&&gave>0);$('cashdone').disabled=c<0;
 }
 if(view==='cardpay')$('cdue').textContent=R(tot);
 if(view==='up'){
  const s=d.sales,v=s.filter(x=>x.void);
  $('uptitle').textContent='Cash-up: '+T().n;
  $('sum').innerHTML=[['Total sales',R(f(s))],['Cash',R(f(s,'cash'))],['Card',R(f(s,'card'))],['Customers',ok(s).length]].map(x=>`<p>${x[0]}<b>${x[1]}</b></p>`).join('');
  table(m===wear?sold(m,s).filter(x=>x.q):sold(m,s),'sold','soldt');
  for(const i of['float','counted'])if(document.activeElement!==$(i))$(i).value=d[i];
  const e=(+d.float||0)+f(s,'cash'),q=d.counted===''?null:d.counted-e;
  $('voided').textContent=v.length?v.length+' ('+R(v.reduce((a,x)=>a+x.total,0))+')':'None';
  $('dcash').textContent=R(f(s,'cash'));$('dexp').textContent=R(e);
  $('diff').textContent=q===null?'Count the cash':q===0?'Balanced':R(Math.abs(q))+(q<0?' short':' over');
  $('recent').innerHTML=s.slice(-10).reverse().map(x=>`<div class="row"><span>${hm(x.t)}, ${Object.keys(x.items).map(k=>x.items[k]+' × '+label(m,k)).join('; ')}<br><b>${R(x.total)} ${x.pay}</b></span>${x.void?'<b>Voided</b>':`<button data-void="${x.id}">${arm==='v'+x.id?'Tap again to void':'Void'}</button>`}</div>`).join('')||'<p class="empty">No sales yet.</p>';
  $('close').textContent=arm==='close'?'Tap again to close this till':'Close till and start fresh';$('close').disabled=!s.length&&!DEMO;
  $('past').hidden=DEMO;
  if(!DEMO){$('closed').innerHTML=(S.closed||[]).slice().reverse().map(x=>`<div class="row"><span>${x.till}, closed ${new Date(x.t).toLocaleDateString('en-ZA')} ${hm(x.t)}<br><b>Total ${R(x.total)}, cash ${R(x.cash)}, card ${R(x.card)}, float ${R(+x.float||0)}, counted ${x.counted===''?'not entered':R(x.counted)}</b></span></div>`).join('')||'<p class="empty">None yet.</p>';
   $('change').textContent=arm==='change'?'Tap again to change till':'Change which till this is';$('change').disabled=s.length>0}
 }
}
const pay=p=>{const d=D();d.sales.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,8),t:Date.now(),items:{...d.cart},total:due(),pay:p});d.cart={};show('sell');sync()};
const start=x=>{
 let old;try{old=JSON.parse(localStorage.getItem(KEY))}catch(e){}
 S=x&&x.S||old||{till:DEMO?0:-1,closed:[],d:{}};tills.forEach((t,i)=>S.d[t.k]=S.d[t.k]||(DEMO?sample(i):fresh0()));gave=x&&x.gave||0;
 $('till').innerHTML=tills.map((t,i)=>`<option value="${i}">${t.n}</option>`).join('');
 $('notes').innerHTML=[10,20,50,100,200].map(n=>`<button data-note="${n}">+ R${n}</button>`).join('')+'<button data-exact>Exact</button>';
 $('keys').innerHTML=[1,2,3,4,5,6,7,8,9,'C',0,'⌫'].map(k=>`<button data-key="${k}" aria-label="${k==='C'?'Clear amount':k==='⌫'?'Delete last digit':k}">${k}</button>`).join('');
 document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const a=b.dataset;
  if(a.set)return choose(a.set);
  if(a.open){S.till=+a.open;return show('up')}
  const c=S.till<0?{}:D().cart;
  if(a.add){c[a.add]=(c[a.add]||0)+1;pick=''}
  else if(a.pick)pick=a.pick;
  else if('back' in a)pick='';
  else if(a.less){if(!--c[a.less])delete c[a.less]}
  else if(a.note){gave+=+a.note;fresh=true}
  else if('exact' in a){gave=due();fresh=true}
  else if(a.key){if(a.key==='C')gave=0;else if(a.key==='⌫')gave=Math.floor(gave/10);else gave=Math.min(99999,(fresh?0:gave*10)+ +a.key);fresh=false}
  else if(a.void){if(arm==='v'+a.void){D().sales.find(x=>x.id===a.void).void=Date.now();arm='';sync()}else arm='v'+a.void}
  else switch(b.id){
   case'clear':D().cart={};break;
   case'cash':gave=0;fresh=true;return show('money');
   case'card':return show('cardpay');
   case'cashdone':return pay('cash');case'carddone':return pay('card');
   case'cashback':case'cardback':return show('sell');
   case'swap':if(!DEMO&&S.dash){if(arm==='dash'){S.dash=0;S.code='';live=null;return show('setup')}arm='dash';break}return show(view==='up'||view==='all'?'sell':'up');
   case'over':return show('all');
   case'change':if(arm==='change'){S.till=-1;return show('setup')}arm='change';break;
   case'close':if(arm==='close'){const d=D(),s=d.sales;if(!DEMO)S.closed.push({k:T().k,till:T().n,t:Date.now(),total:f(s),cash:f(s,'cash'),card:f(s,'card'),float:d.float,counted:d.counted,sales:s});S.d[T().k]=fresh0();arm=''}else arm='close';break;
  }
  draw();
 });
 $('till').onchange=e=>{S.till=+e.target.value;show(view==='up'?'up':'sell')};
 for(const i of['float','counted'])$(i).oninput=e=>{const v=e.target.value.replace(/\D/g,'');e.target.value=v;D()[i]=v===''?'':+v;draw()};
 if(DEMO){const h=window.claude&&window.claude.hot;if(h&&h.snapshot)h.snapshot(()=>({S,gave,view}))}
 else{
  setInterval(()=>{S.dash?pull():sync();note()},15000);addEventListener('online',()=>S.dash?pull():sync());document.addEventListener('visibilitychange',()=>{if(!document.hidden)S.dash?pull():sync()});S.dash?pull():sync();
  offline='Getting ready for offline use. Stay on Wi-Fi.';
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
  if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(r=>{r.active.postMessage('photos');offline='Ready to work offline.';note()}).catch(()=>{offline=navigator.onLine?'Not ready for offline use yet. Reload the page on Wi-Fi.':'';note()});
 }
 show(S.dash?'all':S.till<0?'setup':x&&x.view||'sell');
};
const h=DEMO&&window.claude&&window.claude.hot;
h&&h.ready?h.ready(start):start(h&&h.data||{});
}
