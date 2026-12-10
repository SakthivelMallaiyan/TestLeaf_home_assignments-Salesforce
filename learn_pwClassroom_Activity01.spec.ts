// Validate the Salesforce Login with valid credentials
import test,{ chromium, expect } from "@playwright/test";
test ("Test the Saleforce Login functions:",async({page})=>{
    // lanch the Salesforce site
    await page.goto("https://login.salesforce.com/"); 
    console.log("Salesforce site launched successfully");
    // To click on the Log In with Username button
    await page.getByRole("link",{name:"Log In with Username"}).click(); 
    // To verify the Username label present in the UI
    await expect(page.getByRole("textbox",{name:"Username"})).toBeVisible(); 
     // To Fill out valid Username 
    await page.getByRole("textbox",{name:"Username"}).fill("sakthimsv22.2a30a9db3720@agentforce.com");
    // To verify the Login label present in the UI
    await expect(page.getByRole("button",{name:"Log In"})).toBeVisible();
    // To click on the Log In button
    await page.getByRole("button",{name: "Log In"}).click(); 
     // To verify the Password label present in the UI
    await expect(page.getByRole("textbox",{name:"Password"})).toBeVisible();
    // To Fill out valid Password 
    await page.getByRole("textbox",{name: "Password"}).fill("Salesforcepwd@123456#");
     // To verify the Remember me label present in the UI
    await expect(page.getByRole("checkbox",{name:"Remember me"})).toBeVisible();
    // To Check the Remember me checkbox in the UI
    await page.getByRole("checkbox", { name: "Remember me" }).check(); 
    // To verify the Forgot Password label present in the UI
    await expect(page.getByRole("link",{name:"Forgot Your Password?"})).toBeVisible();
    // To verify the Use Custom Domain label present in the UI
    await expect(page.getByRole("link",{name:"Use Custom Domain"})).toBeVisible(); 
    // To click on the Log In button
    await page.getByRole("button",{name: "Log In"}).click(); 
    //Entered code manually in the textbox -No idea how handle here.
    // To click on the Verify button
    //Logout Code: 
    await page.getByRole("button",{name: "Verify"}).click();  
   // To click on the dropdown inorder get Logout button
    await page.getByRole("tooltip",{name: "View profile"}).click();
    await page.getByRole("link",{name: "Log Out"}).click();
    await page.waitForTimeout(5000);
});

