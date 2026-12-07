import {chromium} from 'playwright';
//browser is a browser instance that can be controlled programmatically. 
// It allows you to automate browser actions, such as opening web pages, clicking buttons, filling forms, and extracting data from websites. You can launch a browser instance, create new pages or tabs, and interact with web elements using the Playwright API.
//browser context is an isolated incognito-like session within a browser. 
// It allows you to create multiple independent browser contexts within a single instance of a browser. Each context can have its own cookies, cache, and other settings, making it useful for testing scenarios that require isolation between different sessions or users.
//page is a single tab or window within a browser context.
async function OpenBrowser() {
    const browser = await chromium.launch({
        headless: false
    });
const context = await browser.newContext();   
//open a new page
const page = await context.newPage();

//open application url
await page.goto('https://www.myntra.com/men-tshirts');
console.log("Application is opened successfully");
}
OpenBrowser();

//use command to run the test: npx playwright test tests/FirstProg.spec.ts --headed
