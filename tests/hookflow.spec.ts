import { expect,test } from "@playwright/test";

test("test1",async()=>{
    console.log("product is added to cart");
    
})
test("test2",async()=>{
    console.log("product is modified in cart");
    
})
test("test3",async()=>{
    console.log("product is removed");
})

test.beforeAll(async()=>{
    console.log("database connectiviy");
    
})
test.afterAll(async()=>{
    console.log("closing database connectivity");
    
})

test.beforeEach(async()=>{
    console.log("navigate to application and login");
    
})
test.afterEach(async()=>{
    console.log("logout and close the");
    
})