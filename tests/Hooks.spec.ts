//Hooks allow us to execute common code before and after each test
import {test} from "@playwright/test"
test.beforeAll(async() =>{
    console.log('Before All')
})

test('Test One',async() =>{
    console.log('Test One')
})

test('Test Two',async() =>{
    console.log('Test Two')
})
test.afterAll(async() =>{
    console.log('After All')
})
test.beforeEach(async()=>{
console.log('Before Each')
})
test.afterEach(async()=>{
console.log('After Each')
})