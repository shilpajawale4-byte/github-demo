import{test,expect}from'@playwright/test';

test('SetBearerToken in Headers API test',async({request})=>{
    const requestHeaders={
        "Accept":"application/json",
        "Authorization":"Bearer your_token_here"
    };

const response=await request.get('https://jsonplaceholder.typicode.com/users/1',
{
    headers:requestHeaders

});

//fetch configured headers from the request object
console.log(requestHeaders);

//fetch individual headers from the request object
console.log(requestHeaders["Accept"]);
console.log(requestHeaders["Authorization"]);

});
