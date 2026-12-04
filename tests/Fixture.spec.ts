import {test} from "@playwright/test"
//page
//name of the fixture
test("pageFixture",async({page})=>{
await page.goto("https://www.instagram.com/?hl=en")
await page.waitForTimeout(2000)
await page.goto("https://nodejs.org/en/download")
await page.waitForTimeout(2000)
})
//npx test tests/Fixture.spec.ts