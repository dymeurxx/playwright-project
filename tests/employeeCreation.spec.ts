import { test, expect } from '@playwright/test';
import { loginWithValidCredentials } from '../utils/loginPage';
import { faker } from '@faker-js/faker';
import { employeeData } from '../utils/randomNames';



  test('Create a new employee', async ({ page }) => {
    await loginWithValidCredentials(page);
    await page.waitForTimeout(5000);
    await page.locator('a[href="/web/index.php/pim/viewPimModule"]').click();
    await page.getByRole('button', { name: 'Add' }).click();

    await page.locator('input[placeholder="First Name"]').fill(employeeData.firstName);
    await page.locator('input[placeholder="Middle Name"]').fill(employeeData.middleName);
    await page.locator('input[placeholder="Last Name"]').fill(employeeData.lastName);

    await page.getByRole('button', { name: 'Save' }).click();
    await page.waitForTimeout(5000);

    
    await page.locator('a[href="/web/index.php/pim/viewPimModule"]').click();
    await page.locator('.oxd-topbar-body-nav-tab-item').nth(1).click();
    await page.locator('input[placeholder="Type for hints..."]').nth(0).fill(employeeData.firstName + ' ' + employeeData.lastName);
    await page.getByRole('button', { name: 'Search' }).click();
    await expect(page.getByRole('row').filter({ hasText: employeeData.firstName })).toContainText(employeeData.firstName);
    await expect(page.getByRole('row').filter({ hasText: employeeData.firstName })).toContainText(employeeData.lastName);

  
});
