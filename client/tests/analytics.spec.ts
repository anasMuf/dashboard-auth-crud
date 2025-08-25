import { test, expect } from '@playwright/test';
import { login }        from './helpers';

test.describe('Analytics Page', () => {
  test('should display analytics overview', async ({ page }) => {
    await login(page);
    
    // Navigate to Analytics page via sidebar
    await page.click('text=Analytics');
    await expect(page).toHaveURL('/analytics');
    
    // Verify page title and description
    await expect(page.locator('h1:has-text("Analytics Dashboard")')).toBeVisible();
    
    // Verify stat cards are visible
    await expect(page.locator('text=Total Users')).toBeVisible();
    await expect(page.locator('text=Total Items')).toBeVisible();
    await expect(page.locator('text=Total Revenue')).toBeVisible();
    await expect(page.locator('text=Total Orders')).toBeVisible();
  });

  test('should navigate back to dashboard', async ({ page }) => {
    await login(page);
    
    // Navigate to Analytics page
    await page.click('text=Analytics');
    await expect(page).toHaveURL('/analytics');
    
    // Navigate back to dashboard via sidebar link
    await page.click('[href="/dashboard"]');
    await expect(page).toHaveURL('/dashboard');
    
    // Verify we're back on dashboard
    await expect(page.locator('h1:has-text("Dashboard Overview")')).toBeVisible();
  });
});
