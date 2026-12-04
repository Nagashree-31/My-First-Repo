import {test,expect}  from "@playwright/test"
import * as fs from "fs"

const path="testdata/validinvalid.json"
let data =JSON.parse(fs.readFileSync(path,'utf-8'))


/*test.describe("saucedemo login with multiple set of data",()=>{
    for(const{id,url,username,password,assertion}of data){
        test(`saucedemo login with multiple set of data ${id}`,async({page})=>{
            await page.goto(url)
            await page.locator("#user-name").fill(username)
            await page.locator("#password").fill(username)
            await page.locator("#login-button").click()
            await expect(page).toHaveURL(assertion)
        })
    }
})*/

test.describe("saucedemo login with valid and invalid data",()=>{

    for(const {id,url,username,password,assertion}of data.valid){
        test(`saucedemo login with valid data ${id}`, async({page})=>{
           await page.goto(url)
            await page.locator("#user-name").fill(username)
            await page.locator("#password").fill(username)
            await page.locator("#login-button").click()
            await expect(page).toHaveURL(assertion)
        })
    }
    for(const {id,url,username,password,assertion}of data.invalid){
        test(`saucedemo login with invalid data ${id}`, async({page})=>{
           await page.goto(url)
            await page.locator("#user-name").fill(username)
            await page.locator("#password").fill(username)
            await page.locator("#login-button").click()
            await expect(page).toHaveURL(assertion)
        })
    }

})

