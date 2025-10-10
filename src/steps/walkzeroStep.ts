import { Given, When, Then } from "@cucumber/cucumber";
import { LoginPage } from "../pageObjects/walkzeropage"
import { driver } from "../setup/hooks"; 

let loginpage: LoginPage;

Given("I open the walkzero login page", async () => {
  loginpage = new LoginPage(driver);
  await loginpage.openloginpage();
});

When("I enter valid username and password", async () => {
  await loginpage.login("kishor.ravichandran@thinq24.com", "Kichu@4565");
});

Then("I should navigate to dashboard page", async () => {
  await loginpage.navigatedashboard();
});

When("I click on the profile tab", async () => {
  await loginpage.clickprofile();
});

Then("I should see username displayed", async () => {
  await loginpage.getname();
});

Then("I log the username in the console", async () => {
  await loginpage.logname();
  // await driver.quit();
});
