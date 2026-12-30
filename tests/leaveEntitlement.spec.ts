import { test, expect } from '@playwright/test';
import { loginWithValidCredentials } from '../utils/loginPage';
import { faker } from '@faker-js/faker';
import { employeeData } from '../utils/randomNames';



  test('Add leave entitlement for the newly added employee', async ({ page }) => {
    test.setTimeout(60000);
    await loginWithValidCredentials(page);
    await page.locator('a[href="/web/index.php/leave/viewLeaveModule"]').click();
    await page.locator('.oxd-topbar-body-nav-tab.--parent').nth(0).click(); //click on Leave Entitlements
    await page.locator('.oxd-topbar-body-nav-tab-link').nth(0).click(); // click on Add Entitlements
    await page.locator('input[placeholder="Type for hints..."]').nth(0).fill(employeeData.firstName + ' ' + employeeData.middleName + ' ' + employeeData.lastName + '' );
    await page.waitForTimeout(5000);
    
    await page.locator('.oxd-autocomplete-option').click(); // click on Add Entitlements
    await page.waitForTimeout(5000);

    
    await page.locator('.oxd-select-text.oxd-select-text--active').nth(0).click(); // click Leave type dropdown
    await page.locator('.oxd-select-option').nth(1).click(); // click bereavment leave
    await page.locator('.oxd-select-text.oxd-select-text--active').nth(1).click(); // click Leave period dropdown
    await page.locator('.oxd-select-option').nth(8).click(); // 
    await page.locator('.oxd-input.oxd-input--active').nth(1).fill('5'); // click Leave entitlement input field
    await page.getByRole('button', { name: 'Save' }).click(); // click Save button
    await page.waitForTimeout(5000);
    await page.getByRole('button', { name: 'Confirm' }).click(); // click Save button
    await page.waitForTimeout(5000);

    // await expect(page.getByRole('row')).toContainText('CAN - BereavementAdded2027-01-012027-31-125');
   await expect(page.getByRole('row').filter({ hasText: 'CAN - BereavementAdded2027-01-012027-31-125' })).toContainText('CAN - BereavementAdded2027-01-012027-31-125');
    await page.waitForTimeout(10000);



});
