const { test, expect } = require('@playwright/test');

test('Edit Letcode', async ({ page }) => {
    await page.goto('https://letcode.in/edit');

    await page.locator('#fullName').fill('AgilanMunisamy');
    await page.locator('#join').clear();

    const text = await page.locator('#getMe').inputValue();
    console.log(text);

    await page.locator('#clearMe').clear();

    await expect(page.locator('#noEdit').isDisabled());

    await expect(page.locator('#dontwrite')).toHaveValue('This text is readonly');


});

test('Button Letcode', async ({ page }) => {

    await page.goto('https://letcode.in/button');
    await page.getByRole('button', { name: 'Goto Home' }).click();
    await expect(page).toHaveURL('https://letcode.in/');
    await page.goBack();
    await page.locator("(//*[@id='isDisabled'])[1]").isDisabled();


});


test('validating the droupdowns sessions', async ({ page }) => {
    await page.goto('https://letcode.in/dropdowns');
    await page.locator("(//*[@id='fruits'])").selectOption("Apple");
    await page.locator("(//*[@id='superheros'])[1]").selectOption("Ghost Rider");

    await expect(page.locator('.subtitle').nth(1))
        .toHaveText('You have selected Ghost Rider')

    const Language = await page.locator("(//*[@id='lang'])").selectOption('Python');
    console.log(Language);
    await expect(page.locator('.subtitle').nth(1))
        .toHaveText('You have selected Python');
    await page.locator("//*[@id='country']").selectOption('India');

});

test('validating the Alert, prompt, confirm in letcode', async ({ page }) => {

    await page.goto('https://letcode.in/alert');

    // alert
    page.once('dialog', async dialog => {
        await dialog.accept();
    });
    await page.locator('#accept').click();

    // confirm
    page.once('dialog', async dialog => {
        await dialog.dismiss();
    });
    await page.locator('#confirm').click();

    // prompt
    page.once('dialog', async dialog => {
        await dialog.accept('Agilan');
    });
    await page.locator('#prompt').click();

    // modern alert
    await page.locator('button.is-success').click();
    await page.locator('.modal-close').click();

});

test('valiadting the form in letcode page', async ({ page }) => {
    await page.goto('https://letcode.in/forms');

    await page.locator('#firstname').fill('Agilan');
    await page.locator('#lasttname').fill('Munisamy');
    await page.locator('#email').fill('AgilanMunisamy2003@gmail.com');

    //await page.locator('.dropdown-item', { hasText: '+91' }).click();
    await page.locator('#Phno').fill('9345973279');

    await page.locator('#Addl1').fill('Krishnagiri');
    await page.locator('#Addl2').fill('Krishnagiri');

    await page.locator('#state').fill('Tamil Nadu');
    await page.locator('#postalcode').fill('632686');

    //await page.locator('#country').selectOption({ label: 'India' });

    await page.locator('input[type="date"]').fill('2003-07-24');
    await page.locator('#male').check();

   
    await page.locator("//*[@type='checkbox']").check();

    
    await page.getByRole('button', { name: 'Submit' }).click();
});


test('Validating the file upload and download management', async ({page}) =>{
    // Upload files
    await page.goto('https://letcode.in/file');
    await page.locator('input[type="file"]').setInputFiles('C:/Users/amunisam/OneDrive - Capgemini/Desktop/Agilan_Resume.docx');
    
    // download files
    await page.locator('//*[@download="sample.xlsx"]').click();
    const filePath = Path.join('download')

});


test('Drag and Drop in letcode practice', async({page})=>{

    await page.goto('https://letcode.in/droppable');

    const source =  page.locator('//*[@class="cdk-drag drag-box"]');
    const target = page.locator('//*[@class="cdk-drop-list drop-box"]');

    await source.dragTo(target);
});

// Move the box inside the container
test('Darg a box inside a container', async ({page})=>{
await page.goto('https://letcode.in/draggable')
    const dragBox = page.locator("//*[@id='sample-box']");

    
await dragBox.dragTo(dragBox, {
  targetPosition: { x: 200, y: 150 }
});

    });


// sort

test('sort the order', async ({ page }) => {

  await page.goto('https://letcode.in/sortable');

  // ✅ Correct locators
  const todos = page.locator('#cdk-drop-list-0 .cdk-drag'); // ToDo items
  const drop = page.locator('#cdk-drop-list-1'); // Done box

  const count = await todos.count();

  for (let i = 0; i < count; i++) {
    const item = todos.nth(0); // always first item
    await item.dragTo(drop);
  }

});


test('MultiSelect', async ({ page }) => {

  await page.goto('https://letcode.in/selectable');

  // ✅ Correct locator for selectable items
  const items = page.locator('#selectable li');

  const count = await items.count();

  for (let i = 0; i < count; i++) {
    const item = items.nth(i);
    await page.pause();

    // Click with Ctrl (for multi-select)
    await item.click({ modifiers: ['Control'] });
  }

});

// Interview Practice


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

test('Validating Language hover in geegs for geegs', async({page})=>{

     await page.goto('https://www.geeksforgeeks.org/');

     await page.locator('li:has-text("Tutorials")').first().hover();
     const  tutorilas= page.locator('li:has-text("Tutorials") >> ul >> li a');

     const count = await tutorilas.count();
     console.log("Total Count of Tutorials:", count);

     for(let i=0;i<count;i++){
        console.log(await tutorilas.nth(i).textContent());
     }

});

test('Validating the practice tab in geegs for geegs', async({page}) =>{

    await page.goto('https://www.geeksforgeeks.org/');

    await page.locator('li:has-text("Practice")').first().hover();
    const item = page.locator('li:has-text("Practice") >> ul >>li a');

    const count = await item.count();
    console.log("Total count of practice:", count);

    for(let i=0;i<count;i++){
        console.log(await item.nth(i).textContent());
    }

});

test.only('Validating the job in geegs', async({page}) =>{
    await page.goto('https://www.geeksforgeeks.org/');
    await page.locator('li:has-text("Job")').first().hover();
    const item = page.locator('li:has-text("Job") >>ul>>li a');

    const count = await item.count();
    console.log("Total count of Jobs", count);

    for(let i=0;i<count;i++){
        console.log(await item.nth(i).textContent());
    }

});









