import {test} from "@playwright/test"

test("mouseaction",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    await page.locator("#name").click()
    await page.keyboard.type("nagashree")
    await page.waitForTimeout(2000)
    await page.locator("#email").focus()
    await page.keyboard.insertText("naga@gmail.com")
    await page.waitForTimeout(2000)

    //press
    

})