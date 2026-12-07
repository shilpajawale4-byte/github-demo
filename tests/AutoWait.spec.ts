//autowait is a feature of playwright which automatically waits 
// for the element to be visible, enabled and stable before performing any action on it. 
// It also waits for the element to be removed from the DOM before performing any action on it. 
// This feature is enabled by default in playwright and 
// we don't need to write any explicit wait statements in our code. 
import{ test, expect } from "@playwright/test";
test("Auto Wait Example", async ({ page }) => {
await page.goto('https://the-internet.herokuapp.com/dynamic_controls');
await page.waitForTimeout(5000);  
//click on Remove button
await page.getByRole('button', { name: 'Remove'}).click();
//playwright will automatically wait for the element to be removed and Add button to be visible
await page.getByRole('button', { name: 'Add'}).click();
//verify the checkbox "It's back!" is visible on the page
await page.locator('#checkbox').isVisible();
console.log("Autowait is working fine and the checkbox is visible on the page");

});