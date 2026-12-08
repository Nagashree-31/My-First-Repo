import {Page,Locator } from "@playwright/test"; 
//page comes from test file
//as in the java create a class using class keyword
class LoginPage{
// list the elements in the page page will be common
    page:Page;
    username:Locator;
    password:Locator;
    loginbutton:Locator;

constructor(page:Page){
    //create a contructor to handle the elements
    //this will indicate cuttent loginpage
    this.page=page;
    this.username=page.locator("#username");
    this.password=page.locator("#password");
    this.loginbutton=page.locator("#submit");

}

//export to test
//Grouping also can be done using method that will reduce the test script in test case

async loginmethod(url:string,username:string,password:string)
{
    await this.page.goto(url);
    await this.username.fill(username);
    await this.password.fill(password);
     await this.loginbutton.click();
}
}
export default LoginPage;

