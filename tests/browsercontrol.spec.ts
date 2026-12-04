import {chromium, test} from "@playwright/test"
test.skip("browsercontrol",async({page})=>{
    await page.goto("https://www.instagram.com/?hl=en")
    let size=page.viewportSize();
    console.log(size);
    await page.setViewportSize({width:800,height:500});
    await page.waitForTimeout(3000)
    let size1=page.viewportSize();
    console.log(size1);
   let Title:string=await page.title();
   let URL:string= page.url();
   console.log(Title);
   console.log(URL); 
})

test("context",async({browser})=>{
    let context1=await browser.newContext();
    const page1= await context1.newPage();
    await page1.goto("https://www.instagram.com/?hl=en")
    console.log(context1.cookies())
    await page1.waitForTimeout(3000)
  
    const context2=await browser.newContext();
    const page2= await context2.newPage();
    await page2.goto("https://www.facebook.com/")
    console.log(await context2.cookies());
    await page2.waitForTimeout(3000)
    
})

test ("instanc",async()=>{
   let browser=await chromium.launch()
   let context= await browser.newContext()
   let page= await context.newPage();
  await page.goto("https://www.facebook.com/") 
  await page.waitForTimeout(3000)
})
teat