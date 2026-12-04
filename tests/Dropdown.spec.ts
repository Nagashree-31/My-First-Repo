import { Locator, test } from "@playwright/test";
test ("Dropdown" ,async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0")
    let country = page.locator("#select3")
     let state = page.locator("#select5")
     let city =page.locator("//label[text()='City']/..//select")

     //by using value
     await country.selectOption({value:'India'})

     //by using label

     await state.selectOption({label:'Karnataka'})

     //by using indexing

     await city.selectOption({index:10})

     //to fetch all option
    // const alltext:string[]=await country.allTextContents();
    // console.log(alltext);

     //to fetch the value which is selected currently
    console.log(await state.inputValue());
     
    //to fetch only one value

    let opt=await page.locator("#countryOpt1").textContent()
    console.log(opt);
    
})

//Custm dropdown
test ("custom" , async({page})=>{
  await page.goto("https://demoqa.com/select-menu")  
   await page.locator("#selectOne").click()
   //select the required option
   await page.getByText("Mr.",{exact:true}).click()
   await page.waitForTimeout(2000)
})

test ("multi-select", async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1")
   let multiselect= page.locator("#select-multiple-native");
   await multiselect.selectOption([{value:'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops'},{value:'Mens Casual Premium Slim Fit T-Shirts'},{value:'Mens Cotton Jacket'}])
   await page.locator("//button[text()='add]").click()
   await page.waitForTimeout(2000)

   // await multiselect.selectOption([{label:'John Hardy Women's L...'},
        {label:'Solid Gold Petite Mi...'},
        {label:'White Gold Plated Pr...'}])
   
      //  await multiselect.selectOption([{index:4},{index:3},{index:2}])

        //deselect
        await multiselect.selectOption([{

        ])

})

test.only("autosuggestion",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("#twotabsearchtextbox").fill("shoes")
    let suggestion:Locator[]=await page.locator("//div[@role='row]").all()
    for(let allsuggestion of suggestion)
    {
        let text =await allsuggestion.textContent()
        if(text?.includes("for women"))
        {
            await allsuggestion.click({force:true})
            break;
        }
    }
    await page.waitForTimeout(3000)
})
