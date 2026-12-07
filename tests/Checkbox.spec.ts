import{ test} from "@playwright/test";

test("Locator Practice", async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(5000);
  await page.locator('#monday').check();
  
  const checkBoxList= page.locator("//input[contains(@id, 'day')]");
  await page.waitForTimeout(5000);
  const count = await page.locator("//input[contains(@id, 'day')]").count();
  console.log("Total number of checkboxes are: "+ count);
  await page.waitForTimeout(5000);

  //Date Picker
  await page.locator("//input[@id='start-date']").fill("2024-06-10");
  await page.waitForTimeout(5000);

//Alert Handling
page.once('dialog', async dialog => {
  console.log(dialog.message());
  await dialog.accept();
});

    await page.waitForTimeout(5000);
    await page.locator("confirmBtn']").click();
    await page.waitForTimeout(5000);
  }
);