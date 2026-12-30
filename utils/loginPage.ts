
// utils/loginPage.ts
import * as dotenv from 'dotenv';
dotenv.config();

import { Page, expect } from '@playwright/test';

const loginUrl = process.env.URL as string;
const dashboard = process.env.DASHBOARD_URL as string;
const username = process.env.USERNAME as string;
const password = process.env.PASSWORD as string;

export async function loginWithValidCredentials(page: Page) {
  await page.goto(loginUrl);

  await page.locator('input[placeholder="Username"]').fill(username);

  await page.locator('input[placeholder="Password"]').fill(password);

  await page.locator('[type="submit"]').click();

}
