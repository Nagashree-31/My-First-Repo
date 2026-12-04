import {expect, test} from "@playwright/test"
import excel from "exceljs"
import path from "path"

/*test ("Excel", async()=>{
    //create a blank workbook
    let book=new excel.Workbook()
    //read a file path
    await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
    //read the name of the sheet
    let sheet=book.getWorksheet("singledata")
    let url=sheet!.getRow(2).getCell(1).toString()
    let username=sheet!.getRow(2).getCell(2).toString()
    let password=sheet!.getRow(2).getCell(2).toString()
    console.log(url);
    console.log(username);
    console.log(password);
    

})

test.describe("print multiple data from excel",()=>{
    const rowcount=3
    for(let row=2;row<=rowcount;row++)
    {
        test(`multiple data ${row}`,async()=>{
            let book =new excel.Workbook()
            await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
            let sheet=book.getWorksheet("multipledata")
            for(let column=1;column<=sheet!.actualColumnCount;column++)
            {
                let data=sheet!.getRow(row).getCell(column).toString()
                console.log(data);
                
            }
        })
    }
})

// to enter data into the application link given from excel sheet
test("read and write", async({page})=>{
    //create a blank workbook
    let book=new excel.Workbook()
    //read a file path
    await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
    //read the name of the sheet
    let sheet=book.getWorksheet("singledata")
    let url=sheet!.getRow(2).getCell(1).toString()
    let username=sheet!.getRow(2).getCell(2).toString()
    let password=sheet!.getRow(2).getCell(3).toString()
await page.goto(url)
await page.locator("#user-name").fill(username)
await page.locator("#password").fill(password)
await page.locator("#login-button").click()
    await expect(page).toHaveURL("https://www.saucedemo.com/")
})*/


//to enter multiple data from excel to application
test.describe("print multiple data from excel",()=>{
    const rowcount=3
    for(let row=2;row<=rowcount;row++)
    {
        test(`multiple data ${row}`,async({page})=>{
            let book =new excel.Workbook()
            await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
            let sheet=book.getWorksheet("multipledata")
             let url=sheet!.getRow(2).getCell(1).toString()
            let username=sheet!.getRow(2).getCell(2).toString()
            let password= sheet!.getRow(2).getCell(3).toString()
            await page.goto(url)
            await page.locator("#user-name").fill(username)
            await page.locator("#password").fill(password)
            await page.locator("#login-button").click()
        })
    }
})