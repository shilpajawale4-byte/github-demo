//Explicit Waits in Playwright 
//means waiting for a specific condition to be met before proceeding with the next step in the test. 
// This is useful when dealing with dynamic content or elements that may take some time to appear 
// or change state on the page. 
// In Playwright, you can use various methods to implement explicit waits, 
// such as `waitForSelector`, `waitForFunction`, and `waitForTimeout`.
import{ test, expect } from "@playwright/test";
test("Explicit Wait Example", async ({ page }) => {
await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');
await page.getByRole('button', { name: 'Start'}).click();
//Explicitly wait for the element with id "finish" to be visible on the page
await page.locator('#finish').waitFor({ 
    state: 'visible',
    timeout: 10000 // wait for a maximum of 10 seconds
});
await expect(page.locator('#finish')).toHaveText('Hello World!');       
console.log("Explicit wait is working fine and Hello World! is visible on the page");

});