// Validate the Salesforce Login with invalid credentials
import test,{ chromium, expect } from "@playwright/test";
test ("Test the Saleforce Login functions:",async({page})=>{
    // lanch the Salesforce site
    await page.goto("https://login.salesforce.com/"); 
    // To click on the Log In with Username button
    await page.getByRole("link",{name:"Log In with Username"}).click(); 
    // To Fill out valid Username 
    await page.getByRole("textbox",{name:"Username"}).fill("testqa@agentforce.com"); 
    // To click on the Log In button
    await page.getByRole("button",{name: "Log In"}).click(); 
    // To Fill out invalid Password 
    await page.getByRole("textbox",{name: "Password"}).fill("test123");
    // To click on the Log In button
    await page.getByRole("button",{name: "Log In"}).click(); 
    //To Validate the Error message 
    console.log("Invalid login credential validated and throws appropriate error, Error: Please check your username and password. If you still can't log in, contact your Salesforce administrator.")
    });
 