import { test, expect } from "@playwright/test";

test('Open Automation Testing Practice', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

//Validating the page url
const actualUrl = page.url();
const expectedUrl = "https://testautomationpractice.blogspot.com/";

await expect(actualUrl).toBe(expectedUrl);
  console.log("Url is validated successfully");
}
); 