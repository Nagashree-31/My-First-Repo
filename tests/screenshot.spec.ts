import{test,expect} from "@playwright/test"

test ("screenshot",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    //only the visible page screenshot
   // await page.screenshot({path:'Screenshot/demo'})
    // to get full screen
   // await page.screenshot({path:'Screenshot/fullscreen'+'.png',fullPage:true})
   //to get timestamp of the screenshot
   let timestamp=Date.now()
   await page.screenshot({path:'Screenshot/fullscree'+timestamp+'.png',fullpage:true})

   //to get screenshot of logo
   //locate the element
   let logo= page.getByAltText("Tricentis Demo Web Shop")
   logo.screenshot({path:'Screenshot/logo'+timestamp+'.png'})

})

test ("screeshotbyconfig",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.locator("#user-name").fill("standard-user1")
})