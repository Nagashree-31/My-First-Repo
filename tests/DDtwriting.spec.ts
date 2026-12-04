import {test} from "@playwright/test"
import excel from "exceljs"
import path from "path"

test ("writing data toexcel" ,async()=>{
    //path of the excel
    const filepath=path.join(__dirname,"../testdata/data.xlsx")

    //creat a workbook
    let book=new excel.Workbook()
    //uploadf the file
    await book.xlsx.readFile(filepath)
    //create a new sheet(if sheet already created get control of it)
    let sheet=book.getWorksheet("sheet3")
    //here sheet is not created, so creating new
if (!sheet){
    sheet =book.addWorksheet("sheet3")
}
// enter data into row,column==1
sheet.getRow(1).getCell(1).value="playwright"
//write method to write data
await book.xlsx.writeFile(filepath)


})

test.only("from app to excel ", async({page})=>{
    const filepath=path.join(__dirname,"../testdata/data.xlsx")
    //create a workbook
    let book=new excel.Workbook()
    await book.xlsx.readFile(filepath)
    let sheet=book.getWorksheet("sheet4")
    if(!sheet){
        sheet=book.addWorksheet("sheet4")
    }
//navigate to app
await page.goto("https://www.amazon.in/")
//enter text
await page.locator("input#twotabsearchtextbox").fill("books")
//wait for text to visible
await page.locator("//div[@role='row']").first().waitFor({state:'visible'})
//store all the data 
let alldata=await page.locator("//div[@role='row']").allTextContents()

// enter row by row
for(let i=0;i<=alldata.length;i++)
{
    //row number 1 1
    sheet!.getRow(i+1).getCell(1).value=alldata[i]
}
await book.xlsx.writeFile(filepath)
})