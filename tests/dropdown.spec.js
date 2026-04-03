import { expect, test } from "allure-playwright";


test('dropdown',async ({page})=>{

await page.goto('https://www.globalsqa.com/demo-site/select-dropdown-menu/')

let values = await page.locator("//select/option").allTextContents();

console.log(values)

let value = ['Afghanistan','Bangladesh','Cambodia','Zimbabwe'];

for(let v of value){
await expect(values).toContain(v)
}

await page.locator("//select").selectOption('Canada')

await expect(page.locator("//option[@value='CAN']")).toHaveText(/canada/i)



})
