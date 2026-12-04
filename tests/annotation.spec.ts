import {test} from "@playwright/test"

/*test ("test1",()=>{
    console.log("test1 executed")   
})
test.only("test2",()=>{
    console.log("test2 executed");  
})
test ("test3",()=>{
    console.log("test3 executed")   
})

test.fail("Annotations fail",async({page})=>{
    console.log("wrong url");
await page.goto("https://www.instagram.com/?hl=en")

})

test.fixme("fixme",async({page})=>{
    console.log("wrong url");
    await page.goto("https://www.instagram.com/?hl=en")
    
})

test("slow",async({page})=>{
    test.slow()
    console.log(test.info().timeout);
    await page.goto("https://www.instagram.com/?hl=en")
    
})

test.describe("login",async()=>{
    test("valid login feature",async({page})=>{
        console.log("valid");
        
    })
    test("invalid login",async()=>{
        console.log("invalid");
        
    })
})*/

test("slow",async({page})=>{
    test.setTimeout(60000);
    await page.goto("https://www.instagram.com/?hl=en")
})

