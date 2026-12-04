import {test,expect} from "@playwright/test"
import path from "path"

//File upload
//Approach 1 hardcoded path
test ("uploadfile",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    //approach 1
    //single file

/*await page.locator("#singleFileInput").setInputFiles("C:/Users/shash/OneDrive/Desktop/Nagashree_BK_Automation_Tester_Resume_UFT.docx")
await page.locator("//button[text()='Upload Single File']").click()

// multiple file
await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/shash/OneDrive/Desktop/Nagashree_BK_Automation_Tester_Resume_UFT.pdf","C:/Users/shash/OneDrive/Desktop/Nagashree_BK_Automation_Tester_Resumee.pdf"])
await page.locator("//button[text()='Upload Multiple Files']").click()
await expect(page.locator("#multipleFilesStatus")).toHaveText(/BrowserControlMethods\.pdf[\s\S]*BuiltInLocator\.pdf/)*/

//approch2 not hard coded choosing file from project
//single file
await page.locator("#singleFileInput").setInputFiles([path.join(__dirname,"../uploadfile/demo.txt")])
await page.locator("//button[text()='Upload Multiple Files']").click()
await expect(page.locator("singleFileStatus")).toContainText("demo.txt")

//multiple file
await page.locator("#multipleFilesInput").setInputFiles([path.join(__dirname,"../upladfile/demo.txt"),path.join(__dirname,"../uploadfile/playwright.txt")])
await page.locator("//button[text()='Upload Multiple Files']").click()
await expect(page.locator("#multipleFilesStatus")).toHaveText(/demo\.txt[\s\S]*playwright\.txt/)

//remove the attached file
await page.locator("#multipleFilesInput").setInputFiles([])
await page.locator("//button[text()='Upload Multiple Files']").click()
await expect(page.locator("#multipleFilesStatus")).toHaveText("No files selected.")


})

