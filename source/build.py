# Run: python3 build.py  (writes the live till to the folder above, and mockup.html here)
import re,json,os,hashlib
os.chdir(os.path.dirname(os.path.abspath(__file__)))
s=open('template.html').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a); s=s.replace(a,b)
# older Chrome safe colours
light="--bg:#fff;--ink:#0a2340;--panel:#e6edf5;--line:#99b3ce;--soft:#3f5a77;--key:#fff"
dark="--bg:#04182e;--ink:#f2f7fc;--panel:#0a2949;--line:#2d5279;--soft:#b4c8dd;--key:#123a63"
s=re.sub(r':root\{color-scheme:light dark;.*?\}\n:root\[data-theme=light\].*?\n',
 f":root{{color-scheme:light;{light};--blue:#004185;--cyan:#0095d5;--red:#da251b}}\n@media(prefers-color-scheme:dark){{:root:not([data-theme=light]){{color-scheme:dark;{dark}}}}}\n:root[data-theme=dark]{{color-scheme:dark;{dark}}}\n",s,flags=re.S)
r('.tile:active{','''.tile.w{background:var(--panel);color:var(--ink);grid-column:span 2;align-items:stretch;padding:8px 10px 10px;gap:4px;justify-content:flex-end}
.tile.w .pic{flex:1;min-height:92px;position:relative}.tile.w .pic svg,.tile.w .pic img{position:absolute;inset:0;width:100%;height:100%;max-width:none;max-height:none;right:auto;bottom:auto;object-fit:contain}
.tile.w span{font-size:16px}.tile.w b{font-size:20px}
.sz{grid-column:1/-1;display:grid;gap:12px;align-content:start}.sz div{display:grid;grid-template-columns:repeat(auto-fit,minmax(96px,1fr));gap:10px}.sz button{min-height:88px;font-size:26px;background:var(--red);color:#fff}.sz .back{min-height:56px;font-size:18px;background:var(--panel);color:var(--ink)}
.tile:active{''')
r('<button id="over">Live overview</button>','<button id="over">Live overview</button>')
r('<div class="row"><span>Cash sales</span>','<div class="row"><span>Voided sales</span><b id="voided"></b></div>\n<div class="row"><span>Cash sales</span>')
r('<button class="red" id="close"></button>','<button class="red" id="close"></button>\n<section class="last" id="past" hidden><h2>Closed cash-ups on this tablet</h2><div id="closed"></div><button id="change" class="blue" style="margin-top:16px;padding:0 18px"></button></section>')
r('<style>\n#all{','''<style>
#setup{padding:28px 16px;width:100%;max-width:760px;margin:auto;flex:1}#setup div{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin-top:18px}#setup button{min-height:92px;font-size:21px}
</style>
<main id="setup" hidden><h2>Which till is this tablet?</h2><p>Choose once. The tablet stays on this till until you change it from the cash-up screen.</p><div id="pickt"></div></main>
<style>
#all{''')
a=s.index('<div class="cols">',s.index('id="hero"'));z=s.index('</main>',a)
sec=lambda i,t:f'<section class="part"><h2>{t}</h2><div class="sum" id="{i}sum"></div><div id="{i}each"></div><table><thead><tr><th>Item</th><th>Qty</th><th>Value</th></tr></thead><tbody id="{i}sold"></tbody><tfoot id="{i}soldt"></tfoot></table></section>'
s=s[:a]+'<div class="cols">'+sec('f','Food')+sec('w','RP Knead')+'</div>\n'+s[z:]
r('.tl{display:block','.part h2{font-size:26px}.part .sum{grid-template-columns:1fr 1fr;margin:10px 0 12px}.part table{margin-top:18px}.tl strong{color:var(--red)}:root[data-theme=dark] .tl strong{color:#ff8a80}\n.tl{display:block')
r('.tile span{font-size:19px','.tile .ph svg{right:-8px;bottom:-10px}.tile .ph img{position:absolute;display:block}.tile.s .ph{position:absolute;inset:0}.tile.s .ph img{right:8px;top:8px;height:calc(100% - 16px);width:46%;object-fit:contain;object-position:right center}.tile.s span{max-width:56%}.tile.z{padding:0;justify-content:flex-end;flex-flow:row wrap;align-items:center;align-content:stretch;gap:0}.tile.z .ph{position:relative;flex:1 0 100%;height:calc(100% - 58px);overflow:hidden}.tile.z .ph img{inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 62%}.tile.z span{flex:1;padding:4px 6px 4px 12px}.tile.z b{padding-right:12px;font-size:28px;height:58px;line-height:58px}\n.tile span{font-size:19px')
r('until you change it from the cash-up screen.</p>','until you change it from the cash-up screen.</p><label for="code">Access code</label><input id="code" autocomplete="off" autocapitalize="characters" spellcheck="false"><p id="smsg" role="status"></p>')
r('#setup button{','#setup label{display:block;margin-top:18px;font-weight:700}#setup input{width:100%;border:2px solid var(--line);background:var(--key);padding:0 14px;font-size:22px;letter-spacing:2px;margin-top:6px}#smsg{min-height:26px;margin-top:8px;font-weight:700}#setup button{')
r('grid-auto-rows:120px','grid-auto-rows:140px')
i=s.index('<script>\n{');s=s[:i]+'<script>\n'+open('app.js').read()+'</script>\n</body>\n</html>\n'
demo=s.replace('__DEMO__','true')
open('mockup.html','w').write(demo.replace('img/${f}.jpg','../img/${f}.jpg'))
live=s.replace('__DEMO__','false')
live=re.sub(r'<meta name="claude:search".*?>\n','<link rel="manifest" href="manifest.webmanifest">\n<meta name="theme-color" content="#004185">\n<link rel="icon" href="icon-192.png">\n<meta name="robots" content="noindex">\n',live)
open('../index.html','w').write(live)
json.dump({"name":"Makarapa Day till","short_name":"Till","id":"./","start_url":"./","scope":"./","display":"fullscreen","display_override":["fullscreen","standalone"],"background_color":"#004185","theme_color":"#004185","icons":[{"src":f"icon-{n}.png","sizes":f"{n}x{n}","type":"image/png","purpose":p} for n in(192,512) for p in("any","maskable")]},open('../manifest.webmanifest','w'),indent=1)
imgs=['https://knead.romanspizza.co.za/wp-content/uploads/2026/10/'+x for x in sorted(set(re.findall(r"'([\w-]+\.webp)'",live)))]
assert len(imgs)==12,len(imgs)
v=hashlib.sha1(live.encode()+b''.join(open('../img/'+x,'rb').read() for x in sorted(os.listdir('../img')))).hexdigest()[:8]
open('../sw.js','w').write(f"""// Keeps the till working with no internet.
const C='till-{v}',P='till-photos';
const SHELL=['./','manifest.webmanifest','icon-192.png','icon-512.png',{','.join(repr('img/'+x+'.jpg') for x in('bbq','pine','meaty','pep','switch','water','pepsi'))}];
const PHOTOS={json.dumps(imgs)};
self.addEventListener('install',e=>e.waitUntil((async()=>{{
  await (await caches.open(C)).addAll(SHELL.map(u=>new Request(u,{{cache:'reload'}})));
  self.skipWaiting();
}})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{{
  for(const k of await caches.keys())if(k!==C&&k!==P)await caches.delete(k);
  await self.clients.claim();
}})()));
self.addEventListener('message',e=>{{if(e.data==='photos')e.waitUntil((async()=>{{
  const c=await caches.open(P);
  await Promise.all(PHOTOS.map(async u=>{{if(!(await c.match(u)))try{{await c.put(u,await fetch(u,{{mode:'no-cors'}}))}}catch(x){{}}}}));
}})())}});
self.addEventListener('fetch',e=>{{
  if(e.request.method!=='GET')return;
  if(e.request.mode==='navigate')return e.respondWith(caches.match('./').then(r=>r||fetch(e.request)));
  e.respondWith(caches.match(e.request.url).then(r=>r||fetch(e.request)));
}});
""")
