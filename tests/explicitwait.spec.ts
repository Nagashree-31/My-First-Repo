import {test} from "@playwright/test"

test("elementBaseWait",async({page})=>
{
    await page.goto("https://www.amazon.in/")
    await page.locator("input#twotabsearchtextbox").fill("shoes")
    //elementbasedwait-text
    //await page.locator("//div[@role='row']",{hasText:'for woman'}).waitFor()
    //elementbasewait-timeout
    await page.locator("//div[@role='row']").first().waitFor({timeout:1000})
    //elementbasewait-state
    //await page.locator("//div[@role='row']").first().waitFor({state:'visible'})
    //elemnetbasewait-selector
    await page.waitForSelector("//div[@role='row']")
    let autosugesstion:string[]=await page.locator("//div[@role='row']").allInnerTexts()
    console.log(autosugesstion);
    

})

test.only ("elementbased", async({page})=>{
    await page.goto("https://www.shoppersstack.com/ ")

})