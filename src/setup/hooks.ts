import { BeforeAll, Before, After, AfterAll, setDefaultTimeout, Status } from "@cucumber/cucumber";

import { Builder, WebDriver } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome";
import { Capabilities } from "selenium-webdriver/lib/capabilities";

export let driver: WebDriver;

let featureResults:Record<string, {passed:string[]; failed:string[]}> = {}

setDefaultTimeout(60000);


BeforeAll(async()=>{
    console.log("//////Starting test suits........//////");   
})

Before(async () => {
  const options = new chrome.Options();
  options.addArguments('--start-maximized');

  // Enable performance logging to capture network requests
  const caps = Capabilities.chrome();
  caps.set('goog:loggingPrefs', { performance: 'ALL', browser: 'ALL' });

  driver = await new Builder()
    .forBrowser("chrome")
    .setChromeOptions(options)
    .withCapabilities(caps)
    .build();

  await driver.manage().window().maximize();
  console.log("Browser is launched with performance logging enabled");
});

After(async(scenario)=>{

    const featureName = scenario.gherkinDocument.feature?.name?? 'Unknown Feature';

    featureResults[featureName] ||= { passed: [], failed: [] };

    if(scenario.result?.status === Status.PASSED){
        featureResults[featureName].passed.push(scenario.pickle.name)
    }else if(scenario.result?.status === Status.FAILED){
        featureResults[featureName].failed.push(scenario.pickle.name)
    }

    if(driver){
        await driver.quit()
        console.log(`Browser is closed after scenario: ${scenario.pickle.name}`);
    }
})

AfterAll(async ()=>{
    console.log('----------------------------------------');
    
    let passed = true;
    for(const[feature,results] of Object.entries(featureResults)){
        console.log(`Feature: ${feature}`);
        console.log(`Passed: ${results.passed.length}`);
        results.passed.forEach(scenario => console.log(` -${scenario}`))
        console.log(`Failed: ${results.failed.length}`);
        results.failed.forEach(scenario => console.log(`  -${scenario}`))  
        
        if(results.failed.length > 0){
            passed = false;
        }
    }
    console.log(passed ? "All scenario Passed": "Some scenario Failed");
    console.log("Test suit is finished");
    console.log('----------------------------------------');
    console.log('----------------------------------------')
})

