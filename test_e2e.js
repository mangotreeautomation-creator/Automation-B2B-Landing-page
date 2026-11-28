import puppeteer from 'puppeteer-core';

async function runTest() {
  console.log('Starting E2E Verification...');
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  const consoleErrors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  await page.goto('http://localhost:4173', { waitUntil: 'networkidle0' });
  console.log('Page loaded successfully.');

  // Test FAQ Accordion click
  console.log('Testing FAQ Accordion toggle...');
  const faqButtons = await page.$$('section button');
  for (const btn of faqButtons) {
    const txt = await page.evaluate(el => el.innerText, btn);
    if (txt.includes('I am not tech-savvy')) {
      await btn.click();
      console.log('FAQ item clicked.');
      break;
    }
  }

  // Click Primary Registration Button: 'CLAIM SEAT NOW' or 'BOOK YOUR SEAT NOW'
  console.log('Clicking Registration CTA button...');
  const allButtons = await page.$$('button');
  for (const btn of allButtons) {
    const txt = await page.evaluate(el => el.innerText, btn);
    if (txt.includes('CLAIM SEAT NOW')) {
      await btn.click();
      console.log('Clicked CLAIM SEAT NOW button.');
      break;
    }
  }

  // Wait for modal input to appear
  console.log('Waiting for modal to open...');
  await page.waitForSelector('input[placeholder="e.g. Ramesh Patel"]', { timeout: 5000 });
  console.log('Registration modal is open!');

  // Capture modal screenshot
  await page.screenshot({ path: 'modal_view.png' });
  console.log('Captured modal_view.png');

  // Fill in form inputs
  await page.type('input[placeholder="e.g. Ramesh Patel"]', 'Anand Verma');
  await page.type('input[placeholder="10-digit mobile number"]', '9820123456');
  await page.type('input[placeholder="ramesh@company.com"]', 'anand@verma-industries.com');
  await page.type('input[placeholder="e.g. Patel Enterprises"]', 'Verma Textiles Pvt Ltd');

  // Submit form
  console.log('Submitting registration form...');
  const submitBtn = await page.$('button[type="submit"]');
  await submitBtn.click();

  // Wait for success screen
  console.log('Waiting for confirmation screen...');
  await page.waitForFunction(() => document.body.innerText.includes("You're In, Anand Verma!"), { timeout: 6000 });
  console.log('Confirmation screen rendered!');

  // Capture success screenshot
  await page.screenshot({ path: 'success_view.png' });
  console.log('Captured success_view.png');

  console.log('Console Errors count:', consoleErrors.length);
  if (consoleErrors.length > 0) {
    console.log('Errors:', consoleErrors);
  }

  await browser.close();
  console.log('All E2E tests PASSED successfully!');
}

runTest().catch(err => {
  console.error('Test error:', err);
  process.exit(1);
});
