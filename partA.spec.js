import { test, expect } from '@playwright/test';

const URL = 'https://www.saucedemo.com';

// 🔐 LOGIN SUCCESS
test('Login - valid credentials', async ({ page }) => {
  await page.goto(URL);

  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  await expect(page).toHaveURL(/inventory/);
});

// ❌ LOGIN FAIL
test('Login - invalid password', async ({ page }) => {
  await page.goto(URL);

  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'wrong_pass');
  await page.click('#login-button');

  await expect(page.locator('[data-test="error"]')).toBeVisible();
});

// 🛒 ADD TO CART (2 ITEMS)
test('Add 2 items to cart', async ({ page }) => {
  await page.goto(URL);

  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  await page.click('#add-to-cart-sauce-labs-backpack');
  await page.click('#add-to-cart-sauce-labs-bike-light');

  await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
});

// 💳 CHECKOUT COMPLETE
test('Complete checkout', async ({ page }) => {
  await page.goto(URL);

  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  await page.click('#add-to-cart-sauce-labs-backpack');
  await page.click('.shopping_cart_link');
  await page.click('#checkout');

  await page.fill('#first-name', 'Ali');
  await page.fill('#last-name', 'Khan');
  await page.fill('#postal-code', '75000');

  await page.click('#continue');
  await page.click('#finish');

  await expect(page.locator('.complete-header'))
    .toHaveText('Thank you for your order!');
});

// 🚪 LOGOUT
test('Logout user', async ({ page }) => {
  await page.goto(URL);

  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  await page.click('#react-burger-menu-btn');
  await page.click('#logout_sidebar_link');

  await expect(page).toHaveURL('https://www.saucedemo.com/');
});

// 🔽 SORT PRICE LOW TO HIGH
test('Sort products low to high', async ({ page }) => {
  await page.goto(URL);

  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  await page.selectOption('.product_sort_container', 'lohi');

  const prices = await page.locator('.inventory_item_price').allTextContents();

  const first = parseFloat(prices[0].replace('$', ''));
  const last = parseFloat(prices[prices.length - 1].replace('$', ''));

  expect(first).toBeLessThanOrEqual(last);
});