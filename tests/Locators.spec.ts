import {test,expect, Locator} from "@playwright/test"
test("getbyAltText",async({page})=>{
   await page.goto("https://demowebshop.tricentis.com/")
   let logo:Locator=page.getByAltText("Tricentis Demo Web Shop",{exact:true})
   await expect(logo).toBeVisible()
})
test("getByText",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/")
 let Text:Locator= page.getByText("Featured products",{exact:true})
 await expect(Text).toBeVisible()
})
test("getByRole",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.getByRole("link",{name:'Register'}).click()
await page.getByRole("radio",{name:'Male',exact:true}).click()
await page.getByRole("textbox",{name:'First name:',exact:true}).fill("nagashree")
await page.getByRole("textbox",{name:'Last name:',exact:true}).fill("bk")
await page.getByRole("textbox",{name:'Password:',exact:true}).fill("naagu@134")
await page.getByRole("textbox",{name:'Confirm password:'}).fill("naagu@134")
await page.getByRole("button",{name:'Register'}).click()
await page.waitForTimeout(3000)
})

test("getBYLAbel",async({page})=>{
   await page.goto("https://demowebshop.tricentis.com/")
   await page.getByRole("link",{name:'Log in'}).click()
   await page.getByLabel("Email:").fill("naga")
   await page.getByLabel("Password:").fill("naga@123")
   await page.waitForTimeout(3000)
})
test("getByplaceholder",async({page})=>{
   await page.goto("https://www.amazon.in/ref=nav_logo")
   await page.getByPlaceholder("Search Amazon.in").fill("mobile")
   await page.waitForTimeout(3000)

})

test.skip("getByTitle",async({page})=>{
 await  page.goto("https://demowebshop.tricentis.com/")
  await page.getByTitle("Show details for Computing and Internet").first().click()
  await page.waitForTimeout(3000)

})
test.only("getByTitle",async({page})=>{
 await  page.goto("https://www.saucedemo.com/")
  await page.getByTestId("Username").fill("naga")
  await page.waitForTimeout(3000)
})