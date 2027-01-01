const path=require('node:path');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const qa=name=>require(process.env.QA_NODE_MODULES?path.join(process.env.QA_NODE_MODULES,name):name);
const {chromium}=qa('playwright');
const {AxeBuilder}=qa('@axe-core/playwright');
const base=(process.env.TEST_URL||'http://127.0.0.1:4174').replace(/\/$/,'');
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try {
    fs.mkdirSync('test-results',{recursive:true});
    const context=await browser.newContext({viewport:{width:1366,height:850},hasTouch:true});
    const page=await context.newPage();
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(base);
    await page.waitForSelector('.pk-stage.rendered');
    await page.locator('.preloader').waitFor({state:'hidden'});
    const shot=name=>page.screenshot({path:'test-results/pk-'+name+'.jpg',quality:87});
    await shot('home');
    assert.deepEqual(await page.locator('.discipline-strip span').allTextContents(),
      ['Robotics','IoT','Applied AI','Computer Vision','Embedded Systems','Web Development']);
    const canvas=page.locator('.pk-stage canvas');
    const signature=()=>canvas.evaluate(c=>c.toDataURL().slice(-3000));
    const changed=async old=>{
      await page.waitForTimeout(155);
      assert.notEqual((await signature())===old,true,'Expected a new canvas frame');
    };
    const box=await canvas.boundingBox();
    const m=page.mouse;
    const checkBurst=async()=>{
      const field=page.locator('body > canvas.pk-burst');
      await field.waitFor({state:'attached',timeout:2500});
      await page.waitForTimeout(445);
      const coverage=await field.evaluate(c=>{
        const rect=c.getBoundingClientRect();
        const ctx=c.getContext('2d');
        const w=Math.floor(c.width/8),h=Math.floor(c.height/8);
        const corners=[0,c.width-w].flatMap(x=>[0,c.height-h].map(y=>{
          const data=ctx.getImageData(x,y,w,h).data;
          return data.some((value,i)=>i%4===3 && value>10);
        }));
        return rect.left===0 && rect.top===0 && rect.right>=innerWidth && rect.bottom>=innerHeight &&
          getComputedStyle(c).pointerEvents==='none' && corners.every(Boolean);
      });
      assert.ok(coverage,'Scatter should reach every corner and allow clicks through');
      await field.waitFor({state:'detached',timeout:4000});
    };
    const start=await signature();
    await m.move(box.x+box.width*.72,box.y+box.height*.45);
    await changed(start);
    const over=await signature();
    await m.down();await m.move(box.x+box.width*.52,box.y+box.height*.46,{steps:6});
    await changed(over);
    await m.up();await m.move(1,1);
    await page.waitForTimeout(800);
    const reset=await signature();
    await canvas.tap();
    await changed(reset);
    await checkBurst();
    await page.locator('.pk-stage').press('ArrowLeft');
    await changed(reset);
    await page.locator('.pk-stage').press('Escape');
    await page.reload();
    assert.equal(await page.locator('.preloader').isVisible(),false);
    await page.setViewportSize({width:390,height:844});
    await page.waitForSelector('.pk-stage.rendered');
    await shot('mobile');
    await canvas.tap();
    await checkBurst();
    await page.emulateMedia({reducedMotion:'reduce'});
    await canvas.tap();
    assert.equal(await page.locator('canvas.pk-burst').count(),0);
    await page.emulateMedia({reducedMotion:'no-preference'});
    for (const selector of ['.yt-social','.yt-link','.site-footer a[href*="youtube.com"]']) {
      assert.equal(await page.locator(selector).getAttribute('href'),'https://youtube.com/@pamindupasandul7295');
    }
    assert.equal(await page.locator('.yt-tour').getAttribute('href'),'https://youtu.be/edIv4YOz38I');
    await page.locator('.yt-tour img').evaluate(i=>{i.loading='eager';return i.decode()});
    await page.setViewportSize({width:1366,height:850});
    const story=page.locator('.event-story');
    await story.scrollIntoViewIfNeeded();
    await story.locator('img').evaluate(i=>i.decode());
    await story.screenshot({path:'test-results/pk-event.jpg'});
    await page.locator('.cert-header a').click();
    await page.waitForURL('**/certificates/');
    const count=()=>page.locator('.cert-grid article:visible').count();
    assert.equal(await count(),18);
    await page.waitForLoadState('networkidle');
    await shot('archive');
    for(const width of [320,390,768,1024,1440]){
      await page.setViewportSize({width,height:880});
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow at '+width);
    }
    for(const [type,n] of Object.entries({award:7,course:8,participation:3,all:18})){
      await page.locator(`[data-type="${type}"]`).click();
      assert.equal(await count(),n);
    }
    const q=page.locator('#find-cert');
    await q.fill('robotics');
    assert.equal(await count(),3);
    await q.fill('zzznothing');
    assert.equal(await count(),0);
    await q.clear();
    for(let i=0;i<2;i++){
      const a=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
      assert.deepEqual(a.violations.map(v=>[v.id,v.nodes[0].target,v.nodes[0].failureSummary]),[]);
      await page.locator('.theme-toggle').click();
    }
    assert.deepEqual(errors,[]);
    console.log('PASS — 3D pointer, full-window burst, YouTube links, drag, tap, keyboard, preloader, photo, six disciplines and 18 searchable certificates.');
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
