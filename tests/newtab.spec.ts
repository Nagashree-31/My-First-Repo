import {expect, test} from "@playwright/test"

test ("newtab",async({browser})=>{
    let context= await browser.newContext() //to navigate new page
    let parentpage= await context.newPage()
    await parentpage.goto("https://testautomationpractice.blogspot.com/")

    let [childtab]=await Promise.all([ //to run parallely
        context.waitForEvent('page'),
        parentpage.locator("//button[text()='New Tab']").click()

    ])
    console.log(await parentpage.title());
    expect(parentpage).toHaveURL("https://testautomationpractice.blogspot.com/")
    console.log((await childtab.title()));
    expect (childtab).toHaveURL("https://www.pavantestingtools.com/")
    
    
})

test ("newwindow",async({browser})=>{
    let context= await browser.newContext() //to navigate new page
    let parentpage= await context.newPage()
    await parentpage.goto("https://testautomationpractice.blogspot.com/")

    let [childwindow]=await Promise.all([ 
        parentpage.waitForEvent('popup'),
        parentpage.locator("//button[text()='view more']").first().click()

    ])
   await parentpage.waitForTimeout(2000)
   await expect(childwindow).toHaveURL("https://demoapps.qspiders.com/ui/browser/product/1")   
})

test ("new tab1",async({browser})=>{
    let context= await browser.newContext() //to navigate new page
    let parentpage= await context.newPage()
    await parentpage.goto("https://demoapps.qspiders.com/ui/browser/product/1")

    let [childtab]=await Promise.all([ 
        context.waitForEvent('page'),
        parentpage.locator("//button[text()='view more']").first().click()

    ])
    let text =await childtab.locator("//h1[text()='Luxury Watch']").textContent()
    console.log(text);
   await expect(childtab.locator("//h1[text()='Luxury watch']")).toContainText("Luxury Watch")
})


test.only("noifications",async({browser})=>{
    let context=await browser.newContext(
        {
            permissions:["notifications"]
        }
    )

    let page=await context.newPage()
    await page.goto("https://demoapps.qspiders.com/ui/browserNot?sublist=0")
    await page.locator("#browNotButton").click()
    let result =await page.evaluate(()=>{
        return Notification.requestPermission()

    })
    console.log(result);
    

})