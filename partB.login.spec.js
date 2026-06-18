import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

// ✅ POSITIVE LOGIN
test('POM - valid login', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/inventory/);
});

// ❌ NEGATIVE LOGIN
test('POM - invalid login', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'wrong_pass');

  await expect(page.locator('[data-test="error"]')).toBeVisible();
});