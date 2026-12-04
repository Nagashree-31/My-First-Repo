import {expect, test} from '@playwright/test'
/*
test ("multipleframe", async({page})=>{
  await page.goto("https://ui.vision/demo/webtest/frames/")
   
  let farme1= page.frameLocator("[src='frame_1.html']")
  await farme1.locator("[name='mytext1']").fill("hello")
  await page.waitForTimeout(2000)

  let frame2= page.frameLocator("[src='frame_2.html']")
  await frame2.locator("[name='mytext2']").fill("hello")
  await page.waitForTimeout(2000)

   let frame4= page.frameLocator("[src='frame_4.html']")
   await frame4.locator("[name='mytext4']").fill("hello")
   await page.waitForTimeout(2000)

   let frame5= page.frameLocator("[src='frame_5.html']")
   await frame5.locator("[name='mytext5']").fill("hello")
   await page.waitForTimeout(2000)
})*/

test ("nested frame",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")
let parentframe= page.frameLocator("[src='frame_3.html']")
let childframe= parentframe.frameLocator("//iframe")
let radio=childframe.locator("//span[text()='I am a human']/../../..//div[@class='AB7Lab Id5V1']")
await radio.check()
await page.waitForTimeout(2000)
await expect(radio).toBeChecked()
})

test.only ("singlde", async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")
    //let frame1=page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1'})
    //await frame1?.locator("[name='mytext1']").fill("hello")
    //await page.waitForTimeout(2000)

    //second way
    //let frame1=page.frameLocator("[src='frame_1.html']")
   // await frame1?.locator("[name='mytext1']").fill("hello")
   // await page.waitForTimeout(2000)

    let frame1=page.locator("[src='frame_1.html']").contentFrame()
   await frame1?.locator("[name='mytext1']").fill("hello")
   await page.waitForTimeout(2000)

})