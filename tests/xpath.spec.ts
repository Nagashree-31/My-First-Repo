import { test } from "@playwright/test"

test("absolute", async ({ page }) => {
    await page.goto("file:///C:/Users/shash/OneDrive/Desktop/Playwright/tests/html.spec.html")
    await page.locator("xpath=/html/body/form/fieldset/input[1]").fill("shashank")
    await page.locator("xpath=/html/body/form/fieldset/input[2]").fill("kc")
    await page.locator("xpath=/html/body/form/fieldset/input[3]").fill("shashu@gmail.com")
    await page.locator("xpath=/html/body/form/fieldset/input[3]").fill("shashu@gmail.com")
    await page.locator("xpath=/html/body/form/fieldset/input[4]").click()
    await page.locator("xpath=/html/body/form/fieldset/input[5]").click()
    await page.locator("xpath=/html/body/form/fieldset/input[6]").click()
    await page.locator("xpath=/html/body/form/fieldset/input[7]").click()
    await page.locator("xpath= /html/body/form/fieldset/button").click()



    await page.waitForTimeout(3000)
})