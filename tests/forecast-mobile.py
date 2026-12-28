"""Run with Python Playwright and Chromium. Exercise text fallback with synthetic inputs only.
No network, voice, 3D renderer or model download. Optionally set CHROMIUM_PATH.
"""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os,urllib.parse,csv
base=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
 for width in (320,360,412,768):
  p=b.new_page(viewport=dict(width=width,height=760),is_mobile=True,has_touch=True)
  errors=[]
  def serve(route):
   u=urllib.parse.urlsplit(route.request.url)
   f=base/u.path.lstrip('/')
   if u.hostname!='test.local' or route.request.method!='GET':errors.append('external');route.abort()
   elif f.is_file() and f.parent==base and f.name!='room.js':route.fulfill(path=f)
   else:route.fulfill(status=404)
  p.route('**/*',serve)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto('https://test.local/twin.html')
  def overflow():return p.evaluate('document.documentElement.scrollWidth-innerWidth')
  p.tap('#staff',timeout=3000)
  p.set_default_timeout(3000)
  assert not overflow()
  assert p.locator('circle').evaluate_all('els=>els.length===7 && els.every(e=>e.cy.baseVal.value>=32 && e.cy.baseVal.value<=101)')
  def metrics():
   return [int(x.strip('명').replace(',','')) for x in p.locator('#numbers b').all_text_contents()]
  assert metrics()==[6235,480,5755]
  p.fill('#limit','1500')
  p.tap('#apply')
  expected=metrics()
  assert expected==[6235,640,5595]
  with p.expect_download() as download:p.tap('#csv')
  with open(download.value.path(),encoding='utf-8-sig') as file:
   row=list(csv.reader(file))[1]
   assert list(map(int,row[7:13]))==[124105,124708,*expected,1500]
  p.tap('#resident')
  assert metrics()==expected
  p.fill('#query','희망률 10%면 수요는?')
  p.tap('#lookup button')
  assert '직접 설정' in p.inner_text('#answer')
  p.add_init_script("""window.SpeechRecognition=window.webkitSpeechRecognition=null;window.calls=0;window.Worker=class{
   postMessage(m){if(m.kind==='load')this.onmessage({data:{kind:'ready'}});else window.calls++}
   terminate(){}
  }""")
  p.tap('#consult')
  p.wait_for_selector('#talk[open]')
  assert all(f'{n:,}명' in p.inner_text('#reply') for n in expected)
  p.tap('#modelToggle')
  assert '준비 완료' in p.inner_text('#modelNote')
  for q,word in [('희망률 10%면 수요는?','직접 설정'),('셔틀과 방문 상담 예산','한 사업'),('지급이 됐나요?','확인하거나 접수할 수 없습니다'),('수요 요약','6,235명')]:
   p.fill('#question',q)
   p.tap('#talk form button')
   assert word in p.inner_text('#reply'),p.inner_text('#reply')
   assert not p.input_value('#question')
  assert p.evaluate('window.calls')==0
  assert not overflow()
  p.tap('#linkOut')
  p.wait_for_selector('#office')
  assert metrics()==expected and not errors,errors
  p.close()
  print("PASS",width)
