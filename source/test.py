# Run from this folder. Uses a pretend database, so no real sales are touched.
import subprocess,time,json,pathlib
from playwright.sync_api import sync_playwright as P
sv=subprocess.Popen(['python3','-m','http.server','8124','-d','..'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
db={};seen={};net=[True];U='http://localhost:8124/'
def api(route):
    if not net[0]:return route.abort()
    q=route.request.post_data_json;fn=route.request.url.split('/')[-1]
    now=time.strftime('%Y-%m-%dT%H:%M:%SZ',time.gmtime())
    if fn=='till_sync':
        if q['code']!='TILLCODE':return route.fulfill(status=403,json={'code':'28000','message':'wrong code'})
        for x in q['rows']:db[x['id']]={**x,'till':q['till_name']}
        seen[q['till_name']]=now;return route.fulfill(json={'ok':True})
    o={'tills':{},'items':{}}
    for t in['food1','food2','food3','food4','wear','wear2']:
        l=[x for x in db.values() if x['till']==t and not x['void']]
        o['tills'][t]={'cash':sum(x['total'] for x in l if x['pay']=='cash'),'card':sum(x['total'] for x in l if x['pay']=='card'),'customers':len(l),'voids':len([x for x in db.values() if x['till']==t and x['void']]),'last_sale':None if not l else time.strftime('%Y-%m-%dT%H:%M:%SZ',time.gmtime(max(x['t'] for x in l)/1000)),'seen':seen.get(t)}
        for x in l:
            for k,v in x['items'].items():o['items'][k]=o['items'].get(k,0)+v
    route.fulfill(json=o)
with P() as p:
    b=p.chromium.launch();er=[]
    def dev():
        c=b.new_context(viewport={'width':1180,'height':740});c.route('**/rest/v1/rpc/**',api);g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto(U);return g
    f=dev();f.fill('#code','nope');f.click('[data-set="0"]');f.wait_for_timeout(300);print(f.inner_text('#smsg'))
    f.fill('#code','tillcode');f.click('[data-set="0"]');f.wait_for_selector('#tiles .tile');f.wait_for_timeout(500);print('photos',f.evaluate("[...document.querySelectorAll('.ph img')].filter(i=>i.naturalWidth).length"));f.click('[data-add="bbq"]');f.click('[data-add="pepsi"]');f.click('#cash');f.click('[data-note="100"]');f.click('#cashdone');f.wait_for_timeout(400);print(f.inner_text('#note'),len(db));f.screenshot(path='/tmp/till-a.png')
    w=dev();w.fill('#code','TILLCODE');w.click('[data-set="4"]');w.wait_for_selector('.tile.w')
    w2=dev();w2.fill('#code','TILLCODE');w2.click('[data-set="5"]');w2.wait_for_selector('.tile.w');w2.click('[data-add="cap-b"]');w2.click('#card');w2.click('#carddone');w2.wait_for_timeout(400);print(w2.inner_text('h1'),[x['till'] for x in db.values()]);net[0]=False;w.click('[data-pick="hood-dj-n"]');w.click('text="L"');w.click('#card');w.click('#carddone');w.wait_for_timeout(400);print('signal lost:',w.inner_text('#note'),len(db))
    net[0]=True;w.evaluate("dispatchEvent(new Event('online'))");w.wait_for_timeout(500);print('signal back:',w.inner_text('#note'),len(db))
    f.click('[data-add="meaty"]');f.click('#card');f.click('#carddone');f.click('#swap');f.locator('[data-void]').first.click();f.locator('[data-void]').first.click();f.click('#close');f.click('#close');f.wait_for_timeout(500);print(len(db),[x['void'] is not None for x in db.values()])
    o=dev();o.fill('#code','DASH');o.click('[data-set="dash"]');o.wait_for_selector('#feach .tl');print(o.inner_text('#weach').split('\n'));print(o.inner_text('#hero').split('\n'),o.inner_text('#fsum').split('\n'),o.inner_text('#wsum').split('\n'),o.inner_text('#feach .tl'));o.screenshot(path='/tmp/till-b.png',full_page=True)
    o.reload();o.wait_for_selector('#feach .tl');print(o.inner_text('#note'))
    d=b.new_page(viewport={'width':1180,'height':740});d.on('pageerror',lambda e:er.append(str(e)));d.goto(''+pathlib.Path('mockup.html').resolve().as_uri()+'');d.click('#over');print(d.inner_text('#hero').split('\n'));d.screenshot(path='/tmp/till-c.png',full_page=True)
    d.set_viewport_size({'width':390,'height':800});d.click('#swap');d.wait_for_timeout(300);d.screenshot(path='/tmp/till-d.png');d.click('#over');print(d.evaluate('document.documentElement.scrollWidth'));d.click('[data-open="4"]');d.click('#swap');d.click('[data-pick="tee-dj-w"]');d.click('text="S"');print(d.inner_text('#total'),er)
sv.terminate()
