import { WebDriver, By, until, WebElement } from "selenium-webdriver";
import assert from "assert";

export class LoginPage{
    driver:WebDriver
    displayedname: string = "";

    constructor(driver:WebDriver){
        this.driver = driver
    }

    username = By.xpath('//input[@placeholder="Email"]')
    password = By.xpath('//input[@placeholder="Password"]')
    rememberme = By.xpath('//input[@type="checkbox"]')
    loginBtn = By.xpath('//button[@type="submit"]')
    profiletab = By.xpath('//img[@class="rounded-circle"]')
    usernameheader = By.xpath('//div[@class="wzt-xl-header"]')

    async openloginpage(){
        await this.driver.get('https://thinq24.walkzero.com/login')
        await this.driver.wait(until.elementLocated(this.username),7000)
    }

    async login(username:string, password:string){
        await(await this.driver.findElement(this.username)).sendKeys(username);
        await(await this.driver.findElement(this.password)).sendKeys(password);
        await(await this.driver.findElement(this.rememberme)).click()
        await(await this.driver.findElement(this.loginBtn)).click()

        await this.driver.wait(until.urlContains('home/mine'),5000)
    }

    async navigatedashboard(){
        const currentUrl = await this.driver.getCurrentUrl()
        assert.ok(currentUrl.includes('home/mine'),`Did not navigate to dashboard, Current URL is ${currentUrl}`)
    }

    async clickprofile(){
        await (await this.driver.findElement(this.profiletab)).click()
        await this.driver.wait(until.elementLocated(this.usernameheader),5000)
    }

    async getname(){
       let element = await this.driver.findElement(this.usernameheader)
       this.displayedname = await element.getText()

        assert.ok(this.displayedname.length > 0, 'Username not displayed')
    }

    async logname(){
        console.log("user's name is: ",this.displayedname);
        // await this.driver.quit()
    }
}
