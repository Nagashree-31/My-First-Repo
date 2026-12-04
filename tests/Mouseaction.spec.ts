import { expect, test } from "@playwright/test"

test("click", async ({ page }) => {
    await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0")
    await page.locator("#btn").click()
    await expect(page.locator(".text-green-600")).toContainText("You selected")

    await page.goto("https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1")
    await page.locator("#btn_a").click({ button: 'right', clickCount: 2, delay: 1000 })
    await page.locator("//dive[text='Yes']").click({ button: 'middle' })
    await expect(page.locator("//div[text()='Yes']")).toContainText("Yes")

    //boundingbox
    /* await page.goto("https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1")
    let box= await page.locator("#btn_a").boundingBox()
     console.log(box)
     await page.mouse.click(box!.x+box!.width/2,box!.y+box!.height/2,{button:'right'})
     await page.waitForTimeout(2000)*/

})

test("Mousehover", async ({ page }) => {
    await page.goto("https://demoapps.qspiders.com/ui/clickHold?sublist=0")
    await page.locator("#circle").hover()


})





//Task

test("task", async ({ page }) => {
    await page.goto("https://yonobusiness.sbi.bank.in/yonobusinesslogin")
    await page.locator('div.showFinanceAward a.ui-dialog-titlebar-close').click();
    await page.locator("#password").fill("nagashree")
    //await page.locator("//button[@fdprocessedid='097726']/child::img").hover()
    await page.locator('.addIcon button img[src="assets/img/Revamp/icon_eye_close.svg"]').hover();
    await page.waitForTimeout(2000)
    await page.mouse.down()
    //await expect(page.locator("#password")).toContainText("nagashree")
    await expect(page.locator("#password"))
        .toHaveValue("nagashree");
    await page.mouse.up()



})
 test.only ("scrolling",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical")
    await page.waitForTimeout(2000)
    await page.mouse.wheel(0,1000)
    await page.waitForTimeout(2000)
    await page.mouse.wheel(0,-500)
    await page.waitForTimeout(2000)

    await page.goto("https://doodles.google")
    await page.locator("#monthDropdown").scrollIntoViewIfNeeded()
    await page.waitForTimeout(2000)

    await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabHorizontal")
    await page.waitForTimeout(6000)
    await page.mouse.wheel(1000,0)
    await page.waitForTimeout(2000)
    await page.mouse.wheel(-500,0)
    await page.waitForTimeout(2000)


 })
