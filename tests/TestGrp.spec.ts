//It organises test cases using test.describe
import {test} from "@playwright/test"
test.describe('Login module',()=>{
  test('Valid login',async({page}) => {
    await page.goto('https://example.com/')
    console.log('Test Valid login')
  })

  test('Invalid login',async({page}) => {
    await page.goto('https://example.com/')
    console.log('Test Invalid login')
  })

  //skip test
  test.skip('Expired login',async({page}) => {
    await page.goto('https://example.com/')
    console.log('Test Expired login')
  })
})