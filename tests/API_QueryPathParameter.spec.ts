import{test,expect}from'@playwright/test';

//Path parameter
test('Path parameter API test',async({request})=>{
const userId=1;
//1st way to pass path parameter
const response=await request.get("https://jsonplaceholder.typicode.com/users/" + userId);
const responsebody=await response.json();
console.log(responsebody);
expect(response.status()).toBe(200);
console.log("=========================================");

//2nd way to pass path parameter
const response2=await request.get("https://jsonplaceholder.typicode.com/users/${userId}");
const responsebody2=await response.json();
console.log(responsebody2);
expect(response2.status()).toBe(200);
console.log("=========================================");
});
//Query parameter
test('Query parameter API test',async({request})=>{
const queryParams={
    _limit:1,
    _page:1
};
const response3=await request.get("https://jsonplaceholder.typicode.com/users",{params:queryParams});
const responsebody3=await response3.json();
console.log(responsebody3);
expect(response3.status()).toBe(200);
console.log("=========================================");

});
