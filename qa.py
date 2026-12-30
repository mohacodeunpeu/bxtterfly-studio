import sys
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
base=sys.argv[1].rstrip('/')+'/'
errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chromium',chromium_sandbox=True)
 for w,h in [(390,844),(1440,900),(320,640),(768,1024),(1024,768),(844,390)]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<500,has_touch=w<500,reduced_motion='reduce')
  p.set_default_timeout(10000)
  p.on('pageerror',lambda e: errors.append(str(e)[:100]))
  p.on('console',lambda m: errors.append(m.text[:110]) if m.type=='error' else None)
  p.on('response',lambda r: errors.append(r.status) if r.status>=400 else None)
  assert p.goto(base).ok
  def click(selector):
   el=p.locator(selector).first
   if w<500: el.tap()
   else: el.click()
  def check():
   assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1 && (!document.querySelector('dialog').open || document.querySelector('dialog').scrollWidth<=document.querySelector('dialog').clientWidth+1)")
   assert 'undefined' not in p.locator('body').inner_text()
  assert p.locator('.photo').evaluate('el=>el.naturalWidth>1000')
  check()
  if w in [390,1440]:p.screenshot(path=f'checks/atelier{w}.png')
  click('#specimen');expect(p.locator('.tone1')).to_have_count(1)
  if w<500:click('[data-side="0"]')
  click('.lamp');expect(p.locator('.low')).to_have_count(1)
  click('.chips');expect(p.locator('.tone2')).to_have_count(1)
  if w<500:click('[data-side="2"]')
  click('.camera');expect(p.locator('.case')).to_be_visible()
  if w in [390,1440]:p.screenshot(path=f'checks/case{w}.png')
  for i in [2,3,1]:
   click(f'.tabs [href="#projets/{i}"]');expect(p.locator('.p'+str(i-1))).to_be_visible()
   assert p.locator('.case a').get_attribute('href').startswith('https://')
   check()
  p.keyboard.press('Escape');expect(p.locator('dialog')).not_to_be_visible()
  if w<500:click('[data-side="1"]')
  for lang in ['fr','en']:
   if lang=='en':click('#lang')
   expect(p.locator('html')).to_have_attribute('lang',lang)
   click('.launch');expect(p.locator('.case')).to_be_visible();click('#close')
   for k in ['services','studio','express','contact','lab']:
    p.goto(base+'?lang='+lang+'#'+k)
    expect(p.locator('dialog')).to_be_visible();check()
    if k=='contact':assert p.locator('article .solid').get_attribute('href')=='https://calendar.app.google/rQnkhYVZDmnwZeJ4A'
   data=set()
   for i in range(3):
    p.locator('#type').select_option(str(i));p.locator('#goal').fill('Business <b>test</b>')
    click('form button')
    expect(p.locator('#result')).to_be_visible()
    assert p.locator('#result b').count()==0
    data.add(p.locator('#result').inner_text())
    if w in [390,1440]:
     with p.expect_download() as save:click('#download')
     assert 'Business <b>test</b>' in save.value.path().read_text(encoding='utf-8')
   assert len(data)==3
   click('#close');expect(p.locator('dialog')).not_to_be_visible()
  print(w,'OK',flush=True)
  p.close()
 b.close()
assert not errors,errors[:6]
