import{ test, expect } from "@playwright/test";

test("Open Automation", async ({ page }) => {
await page.goto('https://the-internet.herokuapp.com/login');
await page.waitForTimeout(5000);
await page.locator('#username').fill('tomsmith');
await page.waitForTimeout(5000); 
await page.locator('#password').fill('SuperSecretPassword!');
await page.waitForTimeout(5000); 
await page.locator("button[type='submit']").click();
await page.waitForTimeout(5000);  
await expect(page).toHaveURL('https://the-internet.herokuapp.com/secure');
console.log("Login is successful");
await page.waitForTimeout(5000); 

//save the storage state to a file
await page.context().storageState({ 
  path: 'auth.json' 
});
console.log("Storage state is saved successfully");
});