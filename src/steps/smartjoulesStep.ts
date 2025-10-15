import { Given, When, Then } from "@cucumber/cucumber";
import { driver } from "../setup/hooks"; 
import { SmartJoulesPage } from "../pageObjects/smartjoulespage";

let smartjoules:SmartJoulesPage;

Given('I open the smart joules login page', async()=>{
    smartjoules = new SmartJoulesPage(driver)
    await smartjoules.opensmartloginpage()
})

When('I enter valid credentials', async()=>{
    await smartjoules.entercredentials('abisheik.vijayarangan@smartjoules.in','Abisheik@Smart123')
})

When('I should navigate to Smart Joules dashboard page', async()=>{
    await smartjoules.navigateDashboard()
})

Then('I log the login API URL in the console', async()=>{
    await smartjoules.logLoginApiUrl()
})