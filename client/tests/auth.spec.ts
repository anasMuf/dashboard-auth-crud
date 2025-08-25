import { test, expect } from '@playwright/test';

test.describe('Dashboard Auth CRUD App', () => {
  test('should load the home page', async ({ page }) => {
    await page.goto('/');
    
    // Check if we're redirected to login page
    await expect(page).toHaveURL('/login');
  });

  test('should show login form', async ({ page }) => {
    await page.goto('/login');
    
    // Check login form elements
    await expect(page.locator('input[placeholder="email"]')).toBeVisible();
    await expect(page.locator('input[placeholder="password"]')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toBeVisible();
    
    // Check form labels/text
    await expect(page.locator('text=Login')).toBeVisible();
    await expect(page.locator('text=Masuk')).toBeVisible();
  });

  test('should show error for invalid login', async ({ page }) => {
    await page.goto('/login');
    
    // Fill form with invalid credentials
    await page.fill('input[placeholder="email"]', 'invalid@test.com');
    await page.fill('input[placeholder="password"]', 'wrongpassword');
    
    // Submit form
    await page.click('button[type="submit"]');
    
    // Wait for error message or stay on login page
    await page.waitForTimeout(2000);
    await expect(page).toHaveURL('/login');
  });

  test('should login successfully with valid credentials', async ({ page }) => {
    await page.goto('/login');
    
    // Fill form with valid credentials (default values from Login.tsx)
    await page.fill('input[placeholder="email"]', 'anasmufti95@gmail.com');
    await page.fill('input[placeholder="password"]', 'password');
    
    // Submit form
    await page.click('button[type="submit"]');
    
    // Wait for redirect to dashboard
    await expect(page).toHaveURL('/', { timeout: 10000 });
  });
});
