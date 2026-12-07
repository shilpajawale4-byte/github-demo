import{ test, expect } from "@playwright/test";

test("Open Automation Testing Practice", async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.waitForTimeout(5000);
  await page.locator('#username').fill('tomsmith');
  await page.locator('#password').fill('SuperSecretPassword!');
  await page.locator('button[type="submit"]').click();
  await page.waitForTimeout(5000);
  //await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
  await expect(page).toHaveURL('https://the-internet.herokuapp.com/secure');
  console.log("Authentication is done successfully");

}
);