// Drives only the disposable Passkey QA package through its visible UI.
// Does not install, clear, or write to the regular Drive package.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';
import { fixturePackInPrompt } from "./qa-pack-consent.mjs";

const args = process.argv.slice(2);
const broker = args[0] === '--broker';
const [serial, action, directory] = broker ? args.slice(1) : args;
assert(/^[a-zA-Z0-9._:-]+$/.test(serial ?? '') &&
  ((['probe', ...(broker ? ['authorize'] : [])].includes(action) && directory === undefined) ||
   (['recipient','restore'].includes(action) && directory && args.length === (broker ? 4 : 3))),
  'Usage: qa-restore-android.mjs [--broker] ADB_SERIAL probe|authorize|recipient OUTPUT_FILE|restore FIXTURE_DIRECTORY');
const packageName = broker ? 'network.awai.drive.passkeyqa.android' : 'network.awai.drive.passkey3099';
const homePackage = 'network.awai.home.passkeyqa';
const source = process.env.AWAI_QA_PLAYWRIGHT;
assert(source?.startsWith('/'),'Set AWAI_QA_PLAYWRIGHT to the absolute playwright/index.mjs path');
const {chromium} = await import(pathToFileURL(source).href);
const adb = (...args) => execFileSync('adb',['-s',serial,...args],{
  encoding:'utf8',timeout:15000,stdio:['ignore','pipe','pipe'],
}).trim();
assert(adb('shell','pm','path',packageName).startsWith('package:'),'Isolated Drive QA app is missing');
assert.match(adb('shell','run-as',packageName,'id'),/^uid=/);
adb('shell','am','start','-W','-n',packageName+'/.MainActivity');
const pid=adb('shell','pidof',packageName);
assert.match(pid,/^[0-9]+$/);
const port=adb('forward','tcp:0','localabstract:webview_devtools_remote_'+pid);
assert.match(port,/^[0-9]+$/);
let browser;
let stage='connect';
try {
  browser=await chromium.connectOverCDP('http://127.0.0.1:'+port,{timeout:10000});
  const page=browser.contexts()[0].pages().find(page=>page.url()==='http://tauri.localhost/');
  assert(page,'Drive QA WebView is unavailable');
  page.setDefaultTimeout(10000);
  stage='account status';
  const status=broker ? page.locator('#account-key') : page.locator('#account-status');
  const authorizedLabel=broker ? /署名を確認済み|Signature verified/i : /認可済み|Device authorized/i;
  await status.waitFor({state:'visible'});
  const authorized=authorizedLabel.test(await status.textContent());
  if(action==='probe'){
    console.log(JSON.stringify({authorized,restoreUI:await page.locator('#restore-form').count()===1}));
  }else if(action==='authorize'){
    assert(!authorized,'Start with an unregistered QA Drive');
    const component=homePackage+'/network.awai.home.AccountBrokerActivity';
    assert(adb('shell','cmd','package','resolve-activity','--brief','-n',component).includes(component),
      'The isolated Awai Home broker is not installed');
    stage='request native account proof';
    await page.locator('#account-begin').click({noWaitAfter:true});
    stage='approve isolated Home native dialog';
    const deadline=Date.now()+20000;
    let clicked=false;
    while(Date.now()<deadline){
      let hierarchy='';
      try{hierarchy=adb('exec-out','uiautomator','dump','/dev/tty');}catch{/* screen still transitioning */}
      const nodes=hierarchy.match(/<node\s[^>]+>/g)??[];
      const isHome=node=>node.includes('package="'+homePackage+'"');
      const scoped=nodes.some(node=>isHome(node)&&node.includes('Drive Passkey QA')&&/kv1:[A-Za-z0-9_-]{43}/.test(node));
      const button=nodes.find(node=>isHome(node)&&node.includes('resource-id="android:id/button1"')&&node.includes('text="承認"'));
      const bounds=button?.match(/bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/);
      if(scoped&&bounds){
        const [left,top,right,bottom]=bounds.slice(1).map(Number);
        assert(right>left&&bottom>top);
        assert(adb('shell','dumpsys','activity','activities').split('\n').some(line=>
          /(?:topResumedActivity|mResumedActivity)/.test(line)&&line.includes(component)));
        adb('shell','input','tap',String(Math.round((left+right)/2)),String(Math.round((top+bottom)/2)));
        clicked=true;
        break;
      }
      await delay(300);
    }
    assert(clicked,'The scoped Awai Home QA approval dialog did not appear');
    stage='validate broker signature in Drive';
    await status.filter({hasText:authorizedLabel}).waitFor({timeout:20000});
    console.log('Drive verified the native Awai Home QA account proof.');
  }else{
    assert(authorized,'Link the dedicated QA identity first');
    if(action==='recipient'){
      stage='show public recipient';
      const sharing=page.getByText(/^(Snapshot sharing|スナップショットの共有)$/);
      if(!await sharing.evaluate(node=>node.closest('details').open))await sharing.click();
      await page.getByRole('button',{name:/^(Show my public key|受信者情報を表示)$/}).click();
      const field=page.getByRole('textbox',{name:/^(Sharing output|共有の出力)$/});
      await page.waitForFunction(()=>[...document.querySelectorAll('textarea[readonly]')].some(node=>node.value.startsWith('{')));
      const recipient=JSON.parse(await field.inputValue());
      assert.match(recipient.id,/^kv1:[A-Za-z0-9_-]{43}$/);
      await writeFile(directory,JSON.stringify(recipient)+'\n',{mode:0o600,flag:'wx'});
      console.log('Saved the QA device’s public recipient.');
    }else{
      stage='check fixture';
      const read=async name=>JSON.parse(await readFile(directory+'/'+name,'utf8'));
      const [plan,grant,published]=await Promise.all([read('manifest.json'),read('android.grant.json'),read('published.json')]);
      assert.equal(plan.basis,grant.basis);
      assert.equal(grant.head.origin,'https://yataverse.com');
      assert.equal(plan.expected.length,2);
      const ids=new Set([grant.head.capsule,...grant.head.packs]);
      assert([...ids].every(id=>/^[a-f0-9]{64}$/.test(id) && published.some(row=>row.id===id)));
      assert(plan.expected.every(row=>/^drive-qa-[a-f0-9-]{36}\/(one|two)\.bin$/.test(row.path)));
      const nativeFiles=()=>adb('shell','run-as',packageName,'find','files/drive-local-v1','-type','f').split('\n');
      const find=(paths,suffix)=>paths.filter(path=>path.endsWith('/'+suffix));
      const before=nativeFiles();
      assert(plan.expected.every(row=>find(before,row.path).length===0),'Restore target was already present');
      const cdp=await page.context().newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
      const seen=new Set();
      cdp.on('Network.responseReceived',({response})=>{
        const url=new URL(response.url);
        if(url.origin!=='https://yataverse.com'||!url.pathname.startsWith('/awai-drive/v1/packs/'))return;
        const id=url.pathname.split('/').at(-1);
        if(ids.has(id)&&response.status===200&&!response.fromDiskCache&&!response.fromServiceWorker) seen.add(id);
      });
      stage='select synthetic grant';
      await page.locator('#restore').click();
      await page.locator('#restore-import summary').click();
      await page.locator('#restore-grant').fill(JSON.stringify(grant));
      await page.locator('#restore-form button[type=submit]').click();
      await page.locator('#restore-point-id').filter({hasText:plan.basis}).waitFor();
      stage='approve QA pack reads and restore';
      const started=performance.now();
      await page.locator('#restore-primary').click();
      const done=page.locator('#restore-primary').filter({hasText:/復元したフォルダを開く|Open the restored folder/});
      const dialog=page.locator('dialog.kotoba-client-consent[open]');
      const scope=dialog.locator('pre.kotoba-client-consent-scope');
      const allow=dialog.getByRole('button',{name:'Allow once',exact:true}).and(dialog.locator('button:enabled'));
      const approvals=new Set();
      for(let i=0;i<=ids.size;i++){
        await done.or(allow).first().waitFor({timeout:30000});
        if(await done.isVisible())break;
        assert(i<ids.size,'Observed more consent requests than declared fixture packs');
        const prompt=await scope.textContent();
        const approved=fixturePackInPrompt(prompt,ids);
        assert(approved&&!approvals.has(approved),'Unexpected storage consent request');
        await allow.scrollIntoViewIfNeeded();
        const button=await allow.boundingBox();
        assert(button,'The armed QA consent button is outside the visible WebView');
        assert.equal(fixturePackInPrompt(await scope.textContent(),ids),approved);
        const touchPoints=[{x:button.x+button.width/2,y:button.y+button.height/2}];
        await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints});
        await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
        await page.waitForFunction(id=>![...document.querySelectorAll('dialog.kotoba-client-consent[open] pre.kotoba-client-consent-scope')].some(node=>
          node.textContent.split('\n').includes('Action: GET /awai-drive/v1/packs/'+id)),approved);
        approvals.add(approved);
      }
      assert(await done.isVisible());
      assert.equal(approvals.size,ids.size,'Missing pack consent');
      assert.equal(seen.size,ids.size,'Missing successful HTTPS fetch for a fixture pack');
      stage='read back restored bytes through QA app sandbox';
      const after=nativeFiles();
      for(const entry of plan.expected){
        const [path,...duplicates]=find(after,entry.path);
        assert(path && !duplicates.length && /^files\/drive-local-v1\/[\p{L}\p{N}._/-]+$/u.test(path));
        assert.equal(Number(adb('shell','run-as',packageName,'stat','-c','%s',path)),entry.size);
        assert.equal(adb('shell','run-as',packageName,'sha256sum',path).split(/\s+/)[0],entry.sha256);
      }
      console.log(JSON.stringify({basis:plan.basis,verifiedFiles:plan.expected.length,httpsPacks:seen.size,
        milliseconds:Math.round(performance.now()-started)}));
    }
  }
} catch(error) {
  console.error('Drive Android QA failed at '+stage+' ('+error.name+')');
  process.exitCode=1;
} finally {
  await browser?.close();
  adb('forward','--remove','tcp:'+port);
}
