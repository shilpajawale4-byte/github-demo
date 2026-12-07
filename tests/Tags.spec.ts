//Tags are the labels used to identify and filter test cases
import {test} from "@playwright/test"

test('Test One @smoke',async({page}) =>{
    await page.goto('https://example.com/')
    console.log('Test One')
})

test('Test Two @regression',async({page}) =>{
    await page.goto('https://google.com/')
    console.log('Test Two')
})
test('Test 3 @smoke',async({page}) =>{
    await page.goto('https://gmail.com/')
    console.log('Test 3')
})

//command: npx playwright test --grep 'smoke'