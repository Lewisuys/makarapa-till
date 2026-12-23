from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch()
    for n in(192,512):
        g=b.new_page(viewport={'width':n,'height':n})
        g.set_content('<body style="margin:0;background:#004185"><svg viewBox="0 0 100 100" width="100%" style="display:block"><circle cx="50" cy="50" r="34" fill="#c9782b"/><circle cx="50" cy="50" r="28" fill="#ffd166"/><g fill="#da251b"><circle cx="39" cy="40" r="6"/><circle cx="60" cy="37" r="6"/><circle cx="63" cy="58" r="6"/><circle cx="43" cy="62" r="6"/></g></svg>')
        g.screenshot(path=f'../icon-{n}.png')
