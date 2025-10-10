import { Given, When, Then } from "@cucumber/cucumber";
import { Builder, By, WebDriver, until } from "selenium-webdriver";
import assert from "assert";

let driver:WebDriver

Given('I am on the DuckDuckGo homepage', async()=>{
    driver = await new Builder().forBrowser('chrome').build()
    await driver.manage().window().maximize()
    await driver.get('https://duckduckgo.com');
})

When('I search for {string}', async function (keyword: string) {
  const searchBox = await driver.findElement(By.name('q'));
  await searchBox.sendKeys(keyword);
  await searchBox.submit();
  await driver.wait(until.titleContains(keyword), 5000);
})

Then('page title should contain {string}', async(keyword:string)=>{
    const title = await driver.getTitle()
    assert.ok(title.includes(keyword), `Excepted title "${keyword}",but actually got "${title}"`)
    // await driver.quit()
})