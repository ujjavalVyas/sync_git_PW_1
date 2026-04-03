
//import {test,expect} from '@playwright/test';

// test('testing..123', async({page, context})=>{


// await page.goto('https://www.google.com/');

// await page.locator("//textarea[@id='APjFqb']").fill('playwright');
// await page.locator("//textarea[@id='APjFqb']").press('Enter');

// const [newpage] = await Promise.all([
//  context.waitForEvent('page'),
//  page.locator("(//h3[contains(text(),'Playwright')])[1]").click()
// ])

// await newpage.waitForLoadState();
// await expect(newpage).toHaveURL(/playwright/);
// await newpage.close();
// await page.bringToFront();
// await expect(page).toHaveURL(/google/);


// })

import { test, expect } from '@playwright/test';

test('testing..123', async ({ page, context }) => {

  await page.goto('https://www.google.com/');
await page.waitForTimeout(2000);
  // Search playwright
  await page.locator("//textarea[@name='q']").fill('playwright');
  await page.keyboard.press('Enter');


  // Wait for new tab
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.locator("(//h3[contains(text(),'Playwright')])[1]").click({ modifiers: ['Control'] })
  ]);

  await newPage.waitForLoadState();

  // Validate playwright page
  await expect(newPage).toHaveURL(/playwright/);

  // Close new tab
  await newPage.close();

  // Back to Google
  await page.bringToFront();
  await expect(page).toHaveURL(/google/);

});