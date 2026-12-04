import{test} from "@playwright/test"
import LoginPage from "./Page/loginpage"
import {data} from "./testdata/data"

test("login+pom",async({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    //create a object
    let loginpage=new LoginPage(page)
    //use object
    await loginpage.username.fill("student")
    await loginpage.password.fill("Password123")
    await loginpage.loginbutton.click()
})
// using grouping of web element can reduce the test lines
test("login+pommethod",async({page})=>
{
    //object
    let loginpage=new LoginPage(page)
    await loginpage.loginmethod("https://practicetestautomation.com/practice-test-login/","student","Password123")
})

//data from 
test.only("login+pom+ddt",async({page})=>
{
    let loginpage=new LoginPage(page)
    let url=data.url
    let username=data.username
    let password=data.password
    await loginpage.loginmethod(Url,username,password)
})