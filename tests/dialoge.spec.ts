import {expect, test} from "@playwright/test"

/*test ("dialogue",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    page.on("dialog",async(dialogs)=>{
        console.log(dialogs.type());//return type pf popup
        console.log(dialogs.message());//return message from popup
        if(dialogs.type()==="alert")
        {
            await dialogs.accept()
            expect(dialogs.message()).toContain("I am an alert box!")
        }
        else if(dialogs.type()==="confirm")
        {
            await dialogs.accept()
            expect(dialogs.message()).toContain("Press a button!")
        }
        else if(dialogs.type()==="prompt"){
            await dialogs.accept()
            expect(dialogs.defaultValue()).toContain("Harry Potter")
            await dialogs.accept("shashank")
        }
           
    })

   // await page.locator("#alertBtn").click()

  // await page.locator("#confirmBtn").click()
 //  expect(page.locator("#demo")).toHaveText("You pressed OK!")
  
   await page.locator("#promptBtn").click()
   expect(page.locator("#demo")).toHaveText("Hello shashank! How are you today")

})*/

test ("dialogue",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    page.once("dialog",async(dialogs)=>{
        console.log(dialogs.type());//return type pf popup
        console.log(dialogs.message());//return message from popup
        if(dialogs.type()==="alert")
        {
            await dialogs.accept()
            expect(dialogs.message()).toContain("I am an alert box!")
        }
        else if(dialogs.type()==="confirm")
        {
            await dialogs.accept()
            expect(dialogs.message()).toContain("Press a button!")
        }
        else if(dialogs.type()==="prompt"){
            expect( dialogs.message()).toContain("please enter your name:")
            expect(dialogs.defaultValue()).toContain("Harry Potter")
            await dialogs.accept("shashank")
        }
           
    })

 await page.locator("#alertBtn").click()
 await page.waitForTimeout(2000)

   await page.locator("#confirmBtn").click()
   await page.waitForTimeout(2000)
 //expect(page.locator("#demo")).toHaveText("You pressed Cancel!")
  
   await page.locator("#promptBtn").click()
   await page.waitForTimeout(2000)
   //expect(page.locator("#demo")).toHaveText("Hello Harry Potter! How are you today?")

})