import{test,expect}from'@playwright/test';

//Path parameter
test('API-UI Integration',async({request, page})=>{
const response=await request.get("https://dummyjson.com/products/1");
expect(response.status()).toBe(200);
const responsebody=await response.json();
const productName=responsebody.title;

//UI Side
await page.setContent(`
    <h1 id="productName">
    Essence Mascara Lash Princess
    </h1>`);
//compare UI and API response    
await page.waitForTimeout(5000);
await expect(page.locator("#productName")).toHaveText(productName);
});