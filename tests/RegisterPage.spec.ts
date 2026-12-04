import { expect,test } from "@playwright/test";
import Register from "../Page/Register";
import Data from "../testdata/Register.json"
test("uploadfile", async({page})=>{
    let RP=new Register(page)
   await RP.launchUrl(Data.url)
   await RP.enterdetails(Data.firstname,Data.lastname,Data.email)
   await RP.selectgender(Data.gender)
   await RP.enterPhoneNumber(Data.phonenumber)
   await RP.selectDate(Data.year,Data.month)
   await RP.selectSubject(Data.subject)
   await RP.selectHobbies(Data.hobbies)
   await RP.file(Data.file)
   await RP.enterCurrentaddredd(Data.currentaddress)
   await RP.selectStateAndCity(Data.state,Data.city)
    await RP.SubmitForm()
})