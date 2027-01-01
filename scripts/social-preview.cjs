// Run after starting the local preview server. Uses the same markup as the homepage.
const path = require('node:path');
const {chromium} = require(process.env.QA_NODE_MODULES ? path.join(process.env.QA_NODE_MODULES,'playwright') : 'playwright');
(async () => {
  const browser = await chromium.launch({channel:'chrome'});
  try {
    const page = await browser.newPage({viewport:{width:1200,height:630}, reducedMotion:'reduce'});
    await page.goto(process.env.TEST_URL || 'http://127.0.0.1:4174/');
    await page.addStyleTag({content:`
      .header-shell,.intro-actions,.intro-links,.discipline-strip {display:none}
      .intro-inner {height:630px}
      .intro-content {padding:0}
      .intro #hero-heading {font-size:93px;margin-block:35px}
      .intro-bio {font-size:25px;max-width:90%;line-height:1.45}
      .pk-art {width:110%;margin-left:-5%} .rendered + #pk-hint {display:none!important}
      .availability-note {font-size:17px}
      .availability-note::before {background:var(--hot);box-shadow:none;width:16px;height:16px}
      .intro:after {content:"";position:absolute;bottom:0;inset-inline:0;height:10px;background:var(--ink)}
    `});
    await page.evaluate(async () => {
      document.querySelector('.availability-note').textContent = 'Engineering portfolio';
      document.querySelector('.intro-bio').textContent = 'Computer Engineering · KDU, Sri Lanka';
      await document.fonts.ready;

    });
    await page.waitForSelector('.pk-stage.rendered');
    await page.waitForLoadState('networkidle');
    await page.screenshot({path:path.join(__dirname,'../assets/social-preview.png')});
  } finally { await browser.close(); }
})();
