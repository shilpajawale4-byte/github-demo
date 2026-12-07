import{ test, expect } from "@playwright/test";

test("Open Automation", async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.waitForTimeout(5000);

await page.evaluate(() => {
 sessionStorage.setItem('username', 'tomsmith');//setItem() store the data in session storage
})
const fetchusername = await page.evaluate(() => {
  return sessionStorage.getItem('username');//getItem() fetch the data from session storage
});
console.log(fetchusername)
});