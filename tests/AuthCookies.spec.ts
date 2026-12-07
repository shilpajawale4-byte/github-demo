import{ test } from "@playwright/test";

test("Open Automation Testing Practice", async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');

//cookies are small pieces of data that are stored on the user's browser by a website. 
// They are used to remember information about the user, such as login credentials, preferences, and session data. Cookies can be set by the server or by client-side scripts, and they are sent back to the server with each subsequent request to the same domain. In web automation testing, cookies can be used to simulate user sessions, maintain authentication states, and test different scenarios without having to log in repeatedly.
//In Playwright, you can manage cookies using the page.context().cookies() method 
// to retrieve cookies, and the page.context().addCookies() method to set cookies. 
// This allows you to manipulate cookies during your automated tests, 
// enabling you to test various scenarios that depend on cookie values.
//In this example, we are adding a cookie named 'theme' with the value 'dark' to the domain 'the-internet.herokuapp.com'. 
await page.context().addCookies([
  {
  name: 'theme',
  value: 'dark',
  domain: 'the-internet.herokuapp.com',
  path: '/',
}
]);
//reading the cookie value
const cookies = await page.context().cookies();
console.log('Reading Cookies:', cookies);//reads all the cookies present in the application

const themeCookie = cookies.find(cookie => cookie.name === 'theme');
console.log(`Reading Cookie value: ${themeCookie?.value}`);
//reads the value of the cookie named 'theme'

//clearing the cookie value
await page.context().clearCookies();
console.log('Cookies cleared successfully');
const cookies2 = await page.context().cookies();
console.log('Reading Cookies:', cookies2);
//returns an empty array as the cookies are cleared successfully
}
);