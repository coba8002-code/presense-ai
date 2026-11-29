"""Device-only behavioral intake UI; no live AI or psychological accuracy claim."""
from pathlib import Path
import json
import wave
from playwright.sync_api import sync_playwright, expect
origin='http://127.0.0.1:5174'
out=Path('artifacts/behavior-lab');out.mkdir(parents=True,exist_ok=True)
for name,seconds in [('short',0.5),('long',31)]:
    with wave.open(str(out/(name+'.wav')),'wb') as f:
        f.setnchannels(1);f.setsampwidth(2);f.setframerate(16000);f.writeframes(b'\0\0'*int(seconds*16000))
with sync_playwright() as p:
    browser=p.chromium.launch(headless=True)
    page=browser.new_page(viewport={'width':1440,'height':1000},accept_downloads=True)
    errors=[];external=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:external.append(r.url) if not r.url.startswith((origin,'blob:','data:')) else None)
    page.goto(origin);page.wait_for_load_state('networkidle')
    page.get_by_role('link',name='상황 리포트·강아지 MBTI 체험하기 →').click()
    page.wait_for_load_state('networkidle')
    expect(page.locator('h1')).to_contain_text('우리 개의 그 순간')
    page.screenshot(path=str(out/'desktop.png'),full_page=True)
    page.locator('#pet-name').fill('<img src=x onerror=alert(1)>')
    page.locator('[name=during]').fill('초인종 직후 현관으로 달려가 세 번 짖었다.')
    page.locator('[name=consent]').check();page.locator('#build-report').click()
    expect(page.locator('#report-result')).to_contain_text('판단 유보')
    assert page.locator('#report-result img').count()==0
    page.locator('[name=before]').fill('초인종이 울렸다.')
    expect(page.locator('#export-area')).to_be_hidden()
    page.locator('[name=triggerKnown]').check()
    page.locator('[name=after]').fill('손님 냄새를 맡고 방석에서 쉬었다.')
    page.locator('#build-report').click()
    expect(page.locator('#report-result')).to_contain_text('직전 상황과 관련된 반응 가능성')
    page.locator('[name=healthConcern]').check();page.locator('#build-report').click()
    expect(page.locator('#report-status')).to_contain_text('전문가 확인 우선')
    expect(page.locator('#report-result')).not_to_contain_text('직전 상황과 관련된 반응 가능성')
    page.locator('[name=healthConcern]').uncheck()
    page.locator('#trait-days').fill('21');page.locator('#trait-contexts').select_option('3')
    page.locator('#survey-questions summary').click()
    for i,select in enumerate(page.locator('#question-groups select').all()):
        select.select_option('0' if i%6 in (2,4) else '4')
    page.locator('#traits-form button').click()
    expect(page.locator('#trait-result')).to_contain_text('SAEQ')
    expect(page.locator('#survey-progress')).to_have_text('24 / 24 문항 응답')
    page.locator('#survey-questions summary').click()
    page.locator('#build-report').click()
    expect(page.locator('#report-result')).to_contain_text('SAEQ')
    page.locator('#download-report').click()
    expect(page.locator('#report-status')).to_contain_text('동의')
    page.locator('#export-consent').check()
    with page.expect_download() as info:page.locator('#download-report').click()
    path=out/'guardian-report.html';info.value.save_as(path)
    html=path.read_text();assert '&lt;img' in html and '<script>' not in html and 'AI 모델 분석 아님' in html
    page.screenshot(path=str(out/'report-desktop.png'),full_page=True)
    page.locator('#pet-name').fill('다른 개')
    expect(page.locator('#trait-result')).to_be_empty()
    expect(page.locator('#survey-progress')).to_have_text('0 / 24 문항 응답')
    expect(page.locator('#export-area')).to_be_hidden()
    page.locator('[name=source][value=audio]').check()
    expect(page.locator('#media-file')).to_be_disabled()
    page.locator('#media-consent').check()
    page.locator('#media-file').set_input_files(str(out/'short.wav'))
    expect(page.locator('#media-status')).to_contain_text('기기에서 파일을 열었습니다')
    page.locator('#media-consent').uncheck()
    expect(page.locator('#local-audio')).to_be_hidden()
    assert page.locator('#local-audio').get_attribute('src') is None
    page.locator('#media-consent').check();page.locator('#media-file').set_input_files(str(out/'long.wav'))
    expect(page.locator('#media-status')).to_contain_text('30초 이하')
    page.locator('[name=source][value=cctv]').check()
    expect(page.locator('#media-help')).to_contain_text('실시간 분석은 아직 제공하지 않습니다')
    page.locator('[name=source][value=text]').check()
    expect(page.locator('#media-area')).to_be_hidden()
    page.set_viewport_size({'width':390,'height':844})
    page.screenshot(path=str(out/'mobile.png'),full_page=True)
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    assert page.evaluate('localStorage.length===0 && sessionStorage.length===0')
    page.locator('#clear-all').click()
    expect(page.locator('#pet-name')).to_have_value('')
    expect(page.locator('#report-result')).to_be_empty()
    expect(page.locator('#export-area')).to_be_hidden()
    response=page.request.get(origin+'/behavior-lab/design-report.md');assert response.status==200 and 'CCTV' in response.text()
    assert not external,external
    assert not errors,errors
    browser.close()
print(json.dumps({'device_only':True,'external_requests':external,'script_errors':errors,'live_ai':False,'checks':['text-only','hypothesis/unknown separation','safety priority','24-item traits','input invalidation','dog switch','consented download','local audio/revocation/duration','CCTV truthful status','mobile','clear/export','design document']}))
