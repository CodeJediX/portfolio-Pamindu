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
    const context=await browser.newContext({reducedMotion:'reduce'});
    const page=await context.newPage();
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    for (const route of ['/', '/work/']){
      await page.goto(base+route+'#moonsplice',{waitUntil:'networkidle'});
      const release=page.locator('#moonsplice');
      const links=await release.locator('a').evaluateAll(nodes=>nodes.map(a=>a.href));
      assert.deepEqual(links,[
        'https://apps.microsoft.com/detail/9MZKB1HPDQDD?hl=en-US&gl=LK',
        'https://pamiya.itch.io/moonsplice',
        'https://apps.microsoft.com/search/publisher?name=Upzide&hl=en-US&gl=LK',
        'https://pamiya.itch.io/'
      ]);
      for(const url of links.slice(2))assert.ok(await page.locator('footer a').evaluateAll((nodes,href)=>nodes.some(n=>n.href===href),url));
      for(const width of [320,390,768,1024,1440]){
        await page.setViewportSize({width,height:900});
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
        assert.ok(await release.locator('a').evaluateAll(nodes=>nodes.every(n=>n.getBoundingClientRect().right<=innerWidth)));
        if(route==='/' && [320,1440].includes(width)){
          await release.screenshot({path:'test-results/release-'+width+'.jpg'});
          const audit=await new AxeBuilder({page}).include('#moonsplice').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
          assert.deepEqual(audit.violations.map(v=>[v.id,v.nodes[0].target]),[]);
        }
      }
      if(route==='/work/'){
        for(const query of ['Moonsplice','Upzide','Pamiya','mpv','Microsoft Store']){
          await page.locator('#find-work').fill(query);
          assert.equal(await release.isVisible(),true);
        }
        await page.locator('#find-work').fill('zzzzz');
        assert.equal(await release.isVisible(),false);
      } else {
        await page.locator('.circuit-drawing').screenshot({path:'test-results/circuit.jpg'});
        await page.keyboard.press('Control+k');
        await page.locator('#palette-search').fill('Moonsplice');
        assert.equal(await page.locator('.palette-results a:visible').count(),1);
        await page.keyboard.press('Escape');
      }
    }
    assert.deepEqual(errors,[]);
    console.log('PASS — Moonsplice on both pages, six store and profile links, five widths, accessibility and work search.');
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
