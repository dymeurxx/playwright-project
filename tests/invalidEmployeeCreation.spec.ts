import { test, expect } from '@playwright/test';
import { loginWithValidCredentials } from '../utils/loginPage';
import { faker } from '@faker-js/faker';
import { employeeData } from '../utils/randomNames';



  test('Validate when user leaves the mandatory fields empty', async ({ page }) => {
    await loginWithValidCredentials(page);
    await page.locator('a[href="/web/index.php/pim/viewPimModule"]').click();
    await page.locator('.oxd-topbar-body-nav-tab-item').nth(2).click();
    await page.locator('input[placeholder="Middle Name"]').fill(employeeData.middleName);
    await page.getByRole('button', { name: 'Save' }).click();

    await expect(page.locator('.oxd-input-field-error-message').nth(0)).toBeVisible();

    await expect(page.locator('.oxd-input-field-error-message').nth(1)).toBeVisible();
    await page.waitForTimeout(3000);



});
