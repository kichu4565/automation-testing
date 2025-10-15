import { WebDriver, By, until } from "selenium-webdriver";
import assert from "assert";
import chrome from "selenium-webdriver/chrome";


export class SmartJoulesPage {
  driver: WebDriver;
  loginApiUrl: string = "";


  constructor(driver: WebDriver) {
    this.driver = driver;
  }

  email = By.xpath('//input[@id="email-input"]');
  password = By.xpath('//input[@id="password-input"]');
  loginbtn = By.xpath('//button[@id="login-btn"]');

  async opensmartloginpage() {
    await this.driver.get("https://smartjoules.org/login");
    await this.driver.wait(until.elementLocated(this.email), 20000);
  }

async entercredentials(username: string, password: string) {
  await this.driver.findElement(this.email).sendKeys(username);
  await this.driver.findElement(this.password).sendKeys(password);
  await this.driver.findElement(this.loginbtn).click();

  const caps = await this.driver.getCapabilities();
  const browserName = caps.get('browserName');
  
  if (browserName === 'chrome') {
    await this.driver.manage().logs().get('performance'); 
  }
  
  const logs = await this.driver.manage().logs().get('performance');
  for (const entry of logs) {
    const message = JSON.parse(entry.message).message;
    if (message.method === 'Network.requestWillBeSent') {
      const url = message.params.request.url;
      if (url.includes('/login') || url.toLowerCase().includes('auth')) {
        this.loginApiUrl = url;
      }
    }
  }
  await this.driver.wait(until.urlContains('/dashboard'), 15000);
}

async navigateDashboard() {
  const currentUrl = await this.driver.getCurrentUrl();
    if (!currentUrl.includes('/dashboard')) {
      throw new Error(`Did not navigate to dashboard. Current URL: ${currentUrl}`);
   } 
}

async logLoginApiUrl() {
  console.log("Login API URL is: ", this.loginApiUrl);
  }
}
