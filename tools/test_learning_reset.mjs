// Run after the production build. No browser package or download is required.
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { findChrome, startChrome } from './chrome.mjs'
import { entry } from '../frontend/src/test/fixtures.ts'

const bundle = fileURLToPath(new URL('../custom_components/warmwasser_zirkulation/web/', import.meta.url))
const executable = await findChrome()

const fixture = entry()
// A hosting shell is allowed to clip its custom-element surface. The actual
// scroller must be inside the panel, beyond external host CSS overrides.
const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>html,body,ha-panel-custom{display:block;height:100%;margin:0;overflow:hidden}warmwasser-panel{display:block;height:100%;overflow:hidden}</style>
</head><body><ha-panel-custom></ha-panel-custom><script type="module">
import '/panel.js';
window.sidebarEvents=[];document.addEventListener('hass-toggle-menu',event=>sidebarEvents.push({open:event.detail?.open,composed:event.composed}));
const element=document.createElement('warmwasser-panel');
window.panelFixture=${JSON.stringify(fixture)};window.wsRequests=[];window.rejectReset=false;
Object.assign(element,{panel:{component_name:'custom'},hass:{callWS:async message=>{
  wsRequests.push(message);
  if(message.type==='warmwasser_zirkulation/reset_learning'){
    if(window.rejectReset)throw new Error('synthetic private reset failure');
    panelFixture.sample_size=0;panelFixture.threshold=.12;panelFixture.heatmap.observed_dates=0;
    for(const row of panelFixture.heatmap.rows)for(const cell of row.cells)Object.assign(cell,{observed_days:0,event_days:0,ratio:null});
    return{reset:true};
  }
  return{entries:[panelFixture]};
}},narrow:false,route:{path:'',prefix:'/warmwasser-zirkulation'}});
document.querySelector('ha-panel-custom').append(element);window.testPanel=element;
</script></body></html>`
const assets = new Map([['/', [Buffer.from(html), 'text/html']],
  ['/panel.js', [await readFile(join(bundle, 'panel.js')), 'text/javascript']],
  ['/warmwasser-zirkulation-static/panel.css', [await readFile(join(bundle, 'panel.css')), 'text/css']]])
const server = createServer((request, response) => {
  const asset = assets.get(request.url)
  if (!asset) { response.writeHead(404).end(); return }
  response.writeHead(200, { 'Content-Type': asset[1], 'Cache-Control': 'no-store' }).end(asset[0])
})
server.listen(0, '127.0.0.1'); await once(server, 'listening')
const origin = `http://127.0.0.1:${server.address().port}`
let browser, socket, sequence = 0
const pending = new Map(), exceptions = []
const delay = ms => new Promise(resolve => setTimeout(resolve, ms))
async function until(check, label, timeout = 15000) {
  const stop = Date.now() + timeout
  while (Date.now() < stop) { const result = await check(); if (result) return result; await delay(50) }
  throw new Error(`Timed out: ${label}`)
}
function command(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++sequence
    const timer = setTimeout(() => { pending.delete(id); reject(new Error(`CDP timeout: ${method}`)) }, 5000)
    pending.set(id, { resolve, reject, timer, method }); socket.send(JSON.stringify({ id, method, params }))
  })
}
async function evaluate(expression) {
  const result = await command('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
  assert.ok(!result.exceptionDetails, JSON.stringify(result.exceptionDetails)); return result.result.value
}

try {
  browser = await startChrome(executable, origin)
  const port = browser.port
  const target = await until(async () => (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(item => item.type === 'page' && item.url.startsWith(origin)), 'test page')
  socket = new WebSocket(target.webSocketDebuggerUrl); await once(socket, 'open')
  socket.addEventListener('message', event => {
    const message = JSON.parse(event.data)
    if (message.id) {
      const call = pending.get(message.id); if (!call) return
      pending.delete(message.id); clearTimeout(call.timer)
      message.error ? call.reject(new Error(`${call.method}: ${message.error.message}`)) : call.resolve(message.result)
    } else if (message.method === 'Runtime.exceptionThrown') exceptions.push(message.params.exceptionDetails.text)
  })
  socket.addEventListener('close', () => { for (const call of pending.values()) { clearTimeout(call.timer); call.reject(new Error('Browser closed')) } pending.clear() })
  await command('Runtime.enable')
  await until(() => evaluate("Boolean(window.testPanel?.shadowRoot?.querySelector('.heat-cell'))"), 'Vue panel rendering')
  await evaluate("window.root=testPanel.shadowRoot;window.viewport=root.querySelector('.panel-viewport');true")
  // Explicit learning reset is separate from saving configuration. Exercise the
  // confirmation, cancellation and failure states in the production bundle.
  for(const [width,height,mobile] of [[1280,900,false],[390,844,true]]){
    await command('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile})
    await evaluate("root.querySelectorAll('nav a')[1].click();viewport.scrollTop=0")
    await until(()=>evaluate("root.querySelector('main').id==='settings'"),'learning settings route')
    await evaluate("[...root.querySelectorAll('.settings-nav button')].find(button=>button.textContent.trim()==='Lerndaten').click()")
    await until(()=>evaluate("getComputedStyle(root.querySelector('.learning-data-settings')).display!=='none'"),'learning data section')
    const beforeReset=await evaluate("wsRequests.filter(message=>message.type.endsWith('/reset_learning')).length")
    await evaluate("root.querySelector('.learning-data-settings > button').click()")
    await until(()=>evaluate("Boolean(root.querySelector('.reset-confirmation'))"),'reset confirmation')
    assert.equal(await evaluate("wsRequests.filter(message=>message.type.endsWith('/reset_learning')).length"),beforeReset)
    assert.ok(await evaluate("root.querySelector('.reset-confirmation').textContent.includes(panelFixture.title)"))
    for(const theme of ['light','dark']){
      await evaluate(`if(root.querySelector('.app-shell').dataset.theme!==${JSON.stringify(theme)})root.querySelector('.theme-button').click()`)
      await until(()=>evaluate(`root.querySelector('.app-shell').dataset.theme===${JSON.stringify(theme)}`),'reset theme')
      await evaluate("root.querySelector('.reset-confirmation').scrollIntoView({block:'center'})")
      const bounds=await evaluate("(()=>{const card=root.querySelector('.learning-data-settings'),buttons=[...card.querySelectorAll('button')].map(button=>button.getBoundingClientRect());return{overflow:card.scrollWidth-card.clientWidth,buttons:buttons.map(b=>({left:b.left,right:b.right}))}})()")
      assert.ok(bounds.overflow<=1,'Learning reset text fits without horizontal clipping')
      assert.ok(bounds.buttons.every(button=>button.left>=0&&button.right<=width),'Reset actions remain within viewport')
      if(process.env.CIRCULATION_REVIEW_DIR){
        await mkdir(process.env.CIRCULATION_REVIEW_DIR,{recursive:true})
        const capture=await command('Page.captureScreenshot',{format:'png',captureBeyondViewport:false})
        await writeFile(join(process.env.CIRCULATION_REVIEW_DIR,`learning-reset-${theme}-${width}.png`),Buffer.from(capture.data,'base64'))
      }
    }
    await evaluate("root.querySelector('.reset-confirmation .secondary-button').click()")
    await until(()=>evaluate("!root.querySelector('.reset-confirmation')"),'reset cancellation')
    assert.equal(await evaluate("wsRequests.filter(message=>message.type.endsWith('/reset_learning')).length"),beforeReset)
  }
  await evaluate("window.rejectReset=true;root.querySelector('.learning-data-settings > button').click()")
  await until(()=>evaluate("Boolean(root.querySelector('.reset-confirmation'))"),'reset error confirmation')
  await evaluate("root.querySelector('.reset-confirmation .primary-button').click()")
  await until(()=>evaluate("Boolean(root.querySelector('.learning-data-settings [role=alert]'))"),'reset error feedback')
  assert.ok(await evaluate("!root.querySelector('.learning-data-settings').textContent.includes('synthetic private reset failure')"))
  await evaluate("window.rejectReset=false;root.querySelector('.reset-confirmation .primary-button').click()")
  await until(()=>evaluate("Boolean(root.querySelector('.learning-data-settings .success-message'))"),'reset success feedback')
  assert.deepEqual(await evaluate("wsRequests.filter(message=>message.type.endsWith('/reset_learning')).at(-1)"),
    {type:'warmwasser_zirkulation/reset_learning',entry_id:'synthetic-entry',confirm:true})
  assert.deepEqual(exceptions, [])
  console.log('Learning reset browser checks passed: desktop/mobile, light/dark, confirmation, cancellation, failure, explicit admin command and success.')
} finally {
  if (socket?.readyState === WebSocket.OPEN) { await command('Browser.close').catch(() => {}); socket.close() }
  try { await browser?.stop() }
  finally { server.closeAllConnections(); await new Promise(resolve => server.close(resolve)) }
}
