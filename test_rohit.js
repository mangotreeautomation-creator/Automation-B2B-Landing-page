import puppeteer from 'puppeteer-core';

async function testRohit() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  await page.goto('http://localhost:4173', { waitUntil: 'networkidle0' });
  console.log('Loaded landing page.');

  // Hero section screenshot
  const heroEl = await page.$('section');
  if (heroEl) {
    await heroEl.screenshot({ path: 'rohit_hero_screenshot.png' });
    console.log('Saved rohit_hero_screenshot.png');
  }

  // Mentor section screenshot
  // Scroll down to find Mentor section
  await page.evaluate(() => {
    const el = Array.from(document.querySelectorAll('section')).find(s => s.textContent.includes('Meet Your Mentor'));
    if (el) el.scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 600));

  const mentorEl = await page.evaluateHandle(() => {
    return Array.from(document.querySelectorAll('section')).find(s => s.textContent.includes('Meet Your Mentor'));
  });
  if (mentorEl) {
    await mentorEl.screenshot({ path: 'rohit_mentor_screenshot.png' });
    console.log('Saved rohit_mentor_screenshot.png');
  }

  // Full page screenshot
  await page.screenshot({ path: 'rohit_full_page.png', fullPage: true });
  console.log('Saved rohit_full_page.png');

  await browser.close();
  console.log('Done!');
}

testRohit().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
