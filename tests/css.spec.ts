import { test } from "@playwright/test"
test("cssselector", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/")
    await page.locator("#user-name").fill("nagashree")
    //await page.locator("input#user-name").fill("nagashree")
    await page.locator("input[type='password']").fill("1234")
    // await page.locator("[type='password']").fill("1234")
    await page.locator(".submit-button").click()
    //    await page.locator("input.submit-button").click()
    await page.waitForTimeout(3000)
})
