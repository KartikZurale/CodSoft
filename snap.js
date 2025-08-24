const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

(async () => {
	const browser = await puppeteer.launch({ args: ['--no-sandbox','--disable-setuid-sandbox']});
	const page = await browser.newPage();
	const fileUrl = 'file://' + path.join(__dirname, 'index.html');
	await page.goto(fileUrl, { waitUntil: 'load' });
	await page.setViewport({ width: 1280, height: 800, deviceScaleFactor: 2 });
	await page.screenshot({ path: 'screenshot-desktop.png', fullPage: true });
	await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true });
	await page.screenshot({ path: 'screenshot-mobile.png', fullPage: true });
	await browser.close();
	console.log('Screenshots saved: screenshot-desktop.png, screenshot-mobile.png');
})();