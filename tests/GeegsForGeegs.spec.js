/*Valiadting for geeks for geeks navbar*/
import { test, expect } from '@playwright/test';

test('geeks for geeks check for label', async ({ page }) => {

    await page.goto('https://www.geeksforgeeks.org/');

    // Hover the correct parent menu
    await page.locator('li:has-text("Courses")').first().hover();

    // Use correct text (with spaces)
    const text1 = page.locator('text=DSA / Placements');

    await expect(text1).toBeVisible();

    console.log(await text1.textContent());
});



test('get all courses dropdown items', async ({ page }) => {

    await page.goto('https://www.geeksforgeeks.org/');

    // Hover on Courses menu
    await page.locator('li:has-text("Courses")').first().hover();

    // Get all dropdown items
    const items = page.locator('li:has-text("Courses") >> ul >> li a');

    // Wait for items to appear
    //await expect(items.first()).toBeVisible();

    const count = await items.count();
    console.log('Total items:', count);

    for (let i = 0; i < count; i++) {
        console.log(await items.nth(i).textContent());
    }
});

test('Validating Language hover in geeks for geeks', async ({ page }) => {

    await page.goto('https://www.geeksforgeeks.org/');

    await page.locator('li:has-text("Tutorials")').first().hover();
    const tutorilas = page.locator('li:has-text("Tutorials") >> ul >> li a');

    const count = await tutorilas.count();
    console.log("Total Count of Tutorials:", count);

    for (let i = 0; i < count; i++) {
        console.log(await tutorilas.nth(i).textContent());
    }

});

test('Validating the practice tab in geeks for geeks', async ({ page }) => {

    await page.goto('https://www.geeksforgeeks.org/');

    await page.locator('li:has-text("Practice")').first().hover();
    const item = page.locator('li:has-text("Practice") >> ul >>li a');

    const count = await item.count();
    console.log("Total count of practice:", count);

    for (let i = 0; i < count; i++) {
        console.log(await item.nth(i).textContent());
    }

});



test('Validating the job in geeks', async ({ page }) => {
    await page.goto('https://www.geeksforgeeks.org/');
    await page.locator('li:has-text("Job")').first().hover();
    const item = page.locator('li:has-text("Job") >>ul>>li a');

    const count = await item.count();
    console.log("Total count of Jobs", count);

    for (let i = 0; i < count; i++) {
        console.log(await item.nth(i).textContent());
    }

});


// Sign in geeks for geeks
test.only('Automation sign in geeksForGeeks', async ({ page }) => {
    await page.goto('https://www.geeksforgeeks.org/');
    await page.getByRole('button', { name: 'Sign In' }).click();
    

    await page.locator('(//*[@placeholder="Username or Email"])').type('Agilanmunisamy2003@gmail.com');
    const password = page.locator('(//*[@placeholder="Enter password"])').type('Agilan@123');

    const toggleOn= page.locator('.password-toggle-icon eye-close');
    await toggleOn.click();

    console.log(await password.textContent());
    const toggleOff = page.locator('.password-toggle-icon eye-close');
    await toggleOff.click();

    await page.locator('#rememberMe').check();
    await page.getByRole('button', {name:'Sign In'}).click();

    await expect(page.locator('//*[@class="alert alert-danger"]'));




});