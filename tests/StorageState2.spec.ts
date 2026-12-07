import{ test, expect } from "@playwright/test";
test.use({
  storageState: 'auth.json'
})

test("Open Automation", async ({ page }) => {
await page.goto('https://the-internet.herokuapp.com/secure');
await page.waitForTimeout(5000);  
await expect(page).toHaveURL('https://the-internet.herokuapp.com/secure');
console.log("Authentication verified successfully");
await page.waitForTimeout(5000); 
console.log("Storage state ran successfully and automatically logged in to the application");
});