const fs=require('node:fs'),path=require('node:path'),{spawn}=require('node:child_process'),{pathToFileURL}=require('node:url'),assert=require('node:assert/strict');
const os=require('node:os');
const project=path.resolve(__dirname,'..');
const output=path.resolve(process.env.QA_OUTPUT || path.join(project,'qa-output'));
fs.mkdirSync(output,{recursive:true});
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'decarbone-qa-'));
const isEdge=process.argv.includes('edge'),offline=process.argv.includes('offline'),browser=isEdge?'Edge':'Chrome',mode=offline?'offline':'dist',root=path.join(project,'dist');
const exe=process.env.BROWSER_BIN || (isEdge?'C:/Program Files (x86)/Microsoft/EdgeCore/158.0.4370.33/msedge.exe':'C:/Program Files/Google/Chrome/Application/chrome.exe');
const child=spawn(exe,['--headless=new','--disable-crashpad-for-testing','--disable-gpu','--disable-breakpad','--disable-crash-reporter','--no-sandbox','--disable-features=Crashpad','--disable-background-networking','--no-first-run','--no-default-browser-check','--remote-debugging-pipe','--user-data-dir='+profile,'about:blank'],{stdio:['ignore','ignore','ignore','pipe','pipe'],windowsHide:true});
const results=[],errors=[],network=new Map(),pending=new Map();let seq=0,buffer='',sid,missing=null,delay=0;
child.on('error',error=>{console.error(error.message);process.exit(1);});
const timeout=setTimeout(()=>{console.error('Timeout',results.at(-1),errors);child.kill();process.exit(1);},45000);
function send(method,params={},sessionId){const id=++seq;return new Promise((resolve,reject)=>{pending.set(id,{resolve,reject});child.stdio[3].write(JSON.stringify({id,method,params,sessionId})+'\0');});}
child.stdio[4].on('data',chunk=>{buffer+=chunk.toString();let i;while((i=buffer.indexOf('\0'))>=0){const m=JSON.parse(buffer.slice(0,i));buffer=buffer.slice(i+1);if(m.id){const p=pending.get(m.id);if(p){pending.delete(m.id);if(m.error)p.reject(Error(m.error.message));else p.resolve(m.result);}}else if(m.method==='Runtime.exceptionThrown'){errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);}else if(m.method==='Fetch.requestPaused'){respond(m).catch(e=>{if(!e.message.includes('Invalid InterceptionId'))errors.push(e.message);});}}});
async function respond(m){const {requestId,request}=m.params;const url=new URL(request.url);
  if(url.hostname!=='decarbone.test'){await send('Fetch.continueRequest',{requestId},m.sessionId);return;}
  const name=url.pathname==='/'?'index.html':url.pathname.slice(1);
  const ext=path.extname(name),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.svg':'image/svg+xml'}[ext];
  const file=path.join(root,name);const ok=fs.existsSync(file)&&name!==missing&&mime;const bytes=ok?fs.readFileSync(file):Buffer.from('Missing');
  network.set(name,bytes.length);
  if(delay)await new Promise(r=>setTimeout(r,delay));
  await send('Fetch.fulfillRequest',{requestId,responseCode:ok?200:404,responseHeaders:[{name:'Content-Type',value:(mime||'text/plain')+'; charset=utf-8'}],body:bytes.toString('base64')},m.sessionId);}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const c=(method,p)=>send(method,p,sid);
async function ev(expression){const o=await c('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(o.exceptionDetails)throw Error(o.exceptionDetails.exception?.description||o.exceptionDetails.text);return o.result.value;}
async function until(fn){for(let i=0;i<140;i++){if(await ev(fn))return;await wait(50);}throw Error('Tidak tercapai: '+fn+'; '+JSON.stringify(errors));}
async function check(id,actual,expected){assert.deepEqual(actual,expected,id);results.push({id,actual});}
const q=s=>'document.querySelector('+JSON.stringify(s)+')';
const click=s=>ev(q(s)+'.click()');
const set=(s,v,event='input')=>ev('(()=>{const n='+q(s)+';n.value='+JSON.stringify(v)+';n.dispatchEvent(new Event('+JSON.stringify(event)+',{bubbles:true}));})()');
const gotoPage=async()=>{await c('Page.navigate',{url:offline?pathToFileURL(path.join(root,'DeCarbone.html')).href:'http://decarbone.test/'});await until('!!document.querySelector("#mode")');};
(async()=>{
  const version=await send('Browser.getVersion');console.log(version.product,mode);
  const {targetId}=await send('Target.createTarget',{url:'about:blank'});sid=(await send('Target.attachToTarget',{targetId,flatten:true})).sessionId;
  await c('Page.addScriptToEvaluateOnNewDocument',{source:`window.lab={cls:0,lcp:null}; new PerformanceObserver(l=>{for(const e of l.getEntries()){if(!e.hadRecentInput)window.lab.cls+=e.value;}}).observe({type:'layout-shift',buffered:true});new PerformanceObserver(l=>{for(const e of l.getEntries())window.lab.lcp=e.startTime;}).observe({type:'largest-contentful-paint',buffered:true});`});
  await c('Runtime.enable');await c('Page.enable');if(!offline)await c('Fetch.enable',{patterns:[{urlPattern:'http://decarbone.test/*'}]});
  await c('Emulation.setDeviceMetricsOverride',{width:1440,height:960,deviceScaleFactor:1,mobile:false});
  await c('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await gotoPage();await until('!document.querySelector("#earth").hidden');await wait(250);
  const lab=await ev('({...window.lab, viewport:innerWidth,domReadyMs:performance.getEntriesByType("navigation")[0].domContentLoadedEventEnd})');
  const tree=await c('Accessibility.getFullAXTree');
  await check('navigation landmark',tree.nodes.some(n=>n.role?.value==='navigation' && n.name?.value==='Utama'),true);
  await check('reduced motion',await ev('matchMedia("(prefers-reduced-motion: reduce)").matches && getComputedStyle(document.documentElement).scrollBehavior==="auto"'),true);
  await check('desktop tanpa overflow 1440',await ev('document.documentElement.scrollWidth<=innerWidth'),true);
  if(!offline&&!isEdge)fs.writeFileSync(path.join(output,'desktop.png'),Buffer.from((await c('Page.captureScreenshot')).data,'base64'));
  await check('hero CTA',await ev('document.querySelector(".hero-actions a").hash'),'#kalkulator');
  await check('timeline latest',await ev(q('#timeline .label')+'.textContent'),'TAHUN 2025');
  await click('[aria-label="Tahun sebelumnya"]');await check('timeline previous',await ev(q('#timeline .label')+'.textContent'),'TAHUN 2024');
  await click('[aria-label="Putar linimasa"]');await click('[aria-label="Jeda linimasa"]');await check('timeline play then pause',await ev(q('#timeline .label')+'.textContent'),'TAHUN 2025');
  await click('#card-next');await check('carousel next',await ev(q('.panel.active strong')+'.textContent'),'Transportasi');
  await ev(q('.panel.active')+'.dispatchEvent(new KeyboardEvent("keydown",{key:"ArrowRight",bubbles:true}))');await check('carousel keyboard',await ev(q('.panel.active strong')+'.textContent'),'Pangan');
  const earthBefore=await ev(q('#earth')+'.toDataURL()');await click('#earth-next');await wait(100);await check('globe rotated',earthBefore!==await ev(q('#earth')+'.toDataURL()'),true);
  await click('.wizard-foot .button');await check('blank error',await ev(q('.wizard-body [role=alert]')+'.textContent.includes("Isi")'),true);
  await set('#mode','demo','change');await set('.field input','100');await click('.wizard-foot .button');
  await set('.field-grid input:nth-of-type(1)','200');await set('.field-grid label:nth-child(3) input','1');await click('.wizard-foot .button');
  await click('.wizard-foot .buttons button');await check('back keeps journey',await ev(q('.field-grid label:nth-child(2) input')+'.value'),'200');await click('.wizard-foot .button');
  await set('.field input','10');await click('.wizard-foot .button');await check('review 3 categories',await ev('document.querySelectorAll(".reviewrow").length'),3);
  await click('.wizard-foot .button');await check('demo total',await ev(q('#report .big')+'.textContent'),'120,00');
  await check('demo simulation 25%',await ev(q('.sim output')+'.textContent.includes("100,00")'),true);
  await click('#report .buttons button');await check('retained electricity',await ev(q('.field input')+'.value'),'100');
  await set('#mode','production','change');await set('#allocation','household','change');await set('.field-grid label:nth-child(3) input','200');await set('.field-grid label:nth-child(4) input','2');await click('.wizard-foot .button');
  await set('.field-grid label:nth-child(2) input','10');await set('.field-grid label:nth-child(3) input','20');await click('.add');await set('#factor-1','uk-local-bus','change');await set('fieldset:nth-of-type(2) .field:nth-child(2) input','20');await set('fieldset:nth-of-type(2) .field:nth-child(3) input','1');await click('.wizard-foot .button');
  await set('.field input','10');await click('.add');await set('#factor-1','world-tofu','change');await set('fieldset:nth-of-type(2) input','2');await click('.wizard-foot .button');await click('.wizard-foot .button');
  await check('production multimode personal total',await ev(q('#report .big')+'.textContent'),'148,25');await check('production simulation',await ev(q('.sim output')+'.textContent.includes("128,50")'),true);
  await click('#report .buttons button');await set('#factor-0','id-grid-jamali','change');for(let i=0;i<4;i++)await click('.wizard-foot .button');
  await check('separate gases',await ev('Array.from(document.querySelectorAll("#report .big"),n=>n.textContent)'),['87,00','69,25']);
  await click('#report .buttons button');await ev('window.confirm=()=>true');await click('.wizard-foot .textbtn');await check('reset',await ev(q('.field input')+'.value'),'');
  for(let i=0;i<3;i++){await click('.check input');await click('.wizard-foot .button');}await click('.wizard-foot .button');
  await check('all skipped',await ev(q('#report')+'.textContent.includes("0,00 kg/bulan")'),true);
  for(const width of [320,390,768]){await c('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:false});await wait(80);await check('no horizontal scroll '+width,await ev('document.documentElement.scrollWidth<=innerWidth'),true);}
  await c('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});await ev('window.scrollTo(0,0)');await click('#menu');await check('mobile menu',await ev(q('#menu')+'.getAttribute("aria-expanded")'),'true');await click('#navlinks a');await check('mobile menu closes',await ev(q('#menu')+'.getAttribute("aria-expanded")'),'false');
  await gotoPage();await ev('window.scrollTo({top:0,behavior:"instant"})');await wait(260);if(!isEdge&&!offline)fs.writeFileSync(path.join(output,'mobile.png'),Buffer.from((await c('Page.captureScreenshot')).data,'base64'));
  if(!offline){
    missing='src/data/emission-factors.json';delay=80;await gotoPage();await until('document.querySelector("#factor-list").textContent.includes("gagal")');
    await set('.field input','1');await click('.wizard-foot .button');await check('missing source blocks estimate',await ev(q('[role=alert]')+'.textContent.includes("Faktor")'),true);
    await set('#mode','demo','change');await check('demo survives missing source',await ev(q('#factor-0')+'.value'),'demo-electric');
    missing='public/assets/images/world-dots.json';await gotoPage();await wait(350);await check('SVG fallback globe',await ev('document.querySelector("#earth").hidden && !document.querySelector(".earth-fallback").hidden'),true);
  }
  await check('no uncaught JS errors',errors,[]);
  fs.writeFileSync(path.join(output,'results-'+browser+'-'+mode+'.json'),JSON.stringify({version:version.product,mode,lab,results,resourceCount:network.size},null,2));console.log(results.length+' browser checks passed');
})().catch(e=>{console.error('after',results.at(-1),e,errors);process.exitCode=1;}).finally(()=>{clearTimeout(timeout);child.kill();});

