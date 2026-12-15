// Test a representative dock against a supplied official Timeline source tree.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { chromium } = require('playwright')
const root = process.argv[2]
assert(root, 'Pass the directory of @deepseek-ai/dsh-timeline')
const source = name => fs.readFileSync(path.join(root, 'src/client', name), 'utf8')
const dock = source('TaskDock.tsx')
for (const token of ['timeline-dock-bar','timeline-dock-toggle','timeline-dock-remove','timeline-dock-title','timeline-dock-percent','data-status','<Progress']) assert(dock.includes(token), token)
const html = `<section class="timeline-dock"><div class="timeline-dock-bar" data-status="active"><span class="timeline-dock-title">整理项目文档</span><div class="timeline-progress" data-segmented><span data-part="done" style="width:60%"></span><span data-part="active" style="width:20%"></span></div><span class="timeline-dock-percent">60%</span><button class="timeline-dock-action timeline-dock-toggle" aria-label="打开任务树">↗</button></div></section>`
const theme = `body{margin:0;background:#f4f6fc;color:#172541;font:16px Arial,'Noto Sans SC';--dsw-alias-label-secondary:#52627e;--dsw-alias-link:#4869de;--dsw-alias-state-success-primary:#20a986;--dsw-alias-bg-layer-1:#dce3ef;--dsw-alias-border-l1:#dde4f1;--dsw-specific-menu:white;--dsw-elevation-panel:0 1px 5px #14284c18;--dsw-radius-md:10px}button{background:none;border:0;font-size:19px}main{padding:30px 36px}header{display:flex;align-items:center;font:bold 24px Arial;gap:8px}article{margin-top:22px}label{display:block;font-size:13px;color:#586783;margin-bottom:9px}footer{background:white;border:1px solid #dce3ef;border-radius:14px;padding:14px;margin-top:5px;color:#718099;font-size:14px}`
async function run(browser,touch) {
  const p = await browser.newPage({hasTouch:touch,viewport:{width:touch?360:640,height:650},deviceScaleFactor:2})
  await p.setContent(`<style>${source('timeline.css')}\n${theme}</style><main>${html}<input></main>`)
  await p.evaluate(()=>{
    window.__ModuleLoader__={load(mod){mod.factory().apply({effect(fn){window.dispose=fn()}})}}
    window.clicks=0
    document.querySelector('.timeline-dock-bar').onclick=()=>window.clicks++
  })
  const bar=p.locator('.timeline-dock-bar'), line=p.locator('.timeline-progress')
  const height=async el=>(await el.boundingBox())?.height
  assert.equal(await height(line),8)
  await p.addScriptTag({path:path.join(__dirname,'client.js')})
  assert.equal(await height(line),3)
  assert.equal(await height(bar),touch?44:24)
  if(touch) await bar.tap({position:{x:12,y:4}})
  else {
    await bar.hover(); assert.equal(await height(line),8)
    await bar.click(); await p.mouse.move(0,0)
    await p.keyboard.press('Tab'); assert.equal(await height(line),8)
    assert.equal(await p.locator('button').evaluate(b=>getComputedStyle(b).opacity),'1')
    await p.keyboard.press('Enter'); await p.keyboard.press('Space'); await p.keyboard.press('Tab')
  }
  assert.equal(await p.evaluate(()=>window.clicks),touch?1:3)
  assert.equal(await height(line),3)
  for(const status of ['blocked','paused','pending','done','active']) {
    await bar.evaluate((b,s)=>b.dataset.status=s,status)
    assert.equal(await bar.isVisible(),status!=='done')
  }
  await bar.evaluate(b=>b.insertAdjacentHTML('beforeend','<button class="timeline-dock-action timeline-dock-remove">×</button>'))
  assert.equal(await height(line),8)
  await bar.evaluate(b=>{b.lastChild.remove(); b.querySelector('button').classList.remove('timeline-dock-toggle')})
  assert.equal(await height(line),8)
  await bar.evaluate(b=>b.querySelector('button').classList.add('timeline-dock-toggle'))
  await p.evaluate(()=>window.dispose()); assert.equal(await height(line),8)
  if(!touch && process.argv.includes('--preview')) {
    const icon=fs.readFileSync(path.join(__dirname,'icon.svg')).toString('base64')
    const row=label=>`<article><label>${label}</label>${html}<footer>输入消息…</footer></article>`
    await p.locator('main').evaluate((m,content)=>m.innerHTML=content,`<header><img src="data:image/svg+xml;base64,${icon}">Dock Slim</header>${row('01　默认   /   Timeline')}${row('02　精简   /   Dock Slim')}${row('03　已完成   /   Done')}`)
    await p.evaluate(async()=>{
      await document.querySelector('img').decode(); await document.fonts.ready
      document.querySelector('article:last-child .timeline-dock-bar').dataset.status='done'
    })
    // Scope the real stylesheet to the two after examples only.
    await p.addScriptTag({path:path.join(__dirname,'client.js')})
    await p.evaluate(()=>{const s=document.querySelector('[data-dsh-dock-slim]');s.textContent=s.textContent.replaceAll('.timeline-dock ', 'article:not(:first-of-type) .timeline-dock ')})
    assert.equal(await height(line.first()),8);assert.equal(await height(line.nth(1)),3);assert.equal(await height(line.last()),undefined)
    await p.locator('main').screenshot({path:'docs/comparison.png'})
    await p.evaluate(()=>{
      document.querySelectorAll('label').forEach((el,i)=>el.textContent=['01   Default','02   Dock Slim','03   Completed'][i])
      document.querySelectorAll('footer').forEach(el=>el.textContent='Message…')
      document.querySelectorAll('.timeline-dock-title').forEach(el=>el.textContent='Update project docs')
    })
    await p.locator('main').screenshot({path:'docs/comparison.en.png'})
  }
  await p.close()
}
;(async()=>{const b=await chromium.launch();try{await run(b,false);await run(b,true);console.log('PASS',require(path.resolve(root,'package.json')).version)}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
