//Local Storage is a web storage that allows JavaScript sites and apps 
// to store and access data right in the browser with no expiration date. 
// This means the data stored in the local storage will persist 
// even after the browser window is closed. 
// Local storage is similar to session storage; 
// the difference is that while data stored in local storage has no expiration time, 
// data stored in session storage gets cleared when the page session ends.
import{ test, expect } from "@playwright/test";

test("Open Automation", async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.waitForTimeout(5000);

await page.evaluate(() => 
//evaluate() method is used to execute JavaScript code in the context of the page.
{
 localStorage.setItem('username', 'tomsmith');//setItem() store the data in local storage
})
const fetchusername = await page.evaluate(() => {
  return localStorage.getItem('username');//getItem() fetch the data from local storage
});
console.log(fetchusername)
});