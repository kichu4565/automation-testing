import { Given, Then, Before, After } from "@cucumber/cucumber";
import { Builder, WebDriver } from "selenium-webdriver";
import assert from "assert";

let driver: WebDriver;


Given('I open the Google homepage', async function () {
  driver = await new Builder().forBrowser('chrome').build();
  await driver.get('https://www.google.com');
});

Then('the title should contain {string}', async function (title: string) {
  const actualTitle = await driver.getTitle();
  assert.ok(actualTitle.includes(title));
  await driver.quit();
});
