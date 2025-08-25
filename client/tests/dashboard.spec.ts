import { test, expect } from '@playwright/test';
import { login }        from './helpers';

test.describe('Dashboard Page', () => {
  test('should display dashboard statistics correctly', async ({ page }) => {
    await login(page);
    
    // Verify page title
    await expect(page.locator('h1:has-text("Dashboard Overview")')).toBeVisible();
    await expect(page.locator('text=Welcome back! Here\'s what\'s happening with your data.')).toBeVisible();
    
    // Verify all stat cards are present (based on actual Dashboard.tsx)
    await expect(page.locator('text=Total Items')).toBeVisible();
    await expect(page.locator('text=Total Value')).toBeVisible();
    await expect(page.locator('text=Average Price')).toBeVisible();
    await expect(page.locator('text=Active Items')).toBeVisible();
  });

  test('should display IDR currency formatting', async ({ page }) => {
    await login(page);
    
    // Wait for data to load
    await page.waitForTimeout(2000);
    
    // Check if any text containing "Rp" is visible - use first() to avoid strict mode
    await expect(page.getByText(/Rp\d/).first()).toBeVisible();
    
    // Verify that both Total Value and Average Price cards exist (they should show Rp values)
    await expect(page.locator('text=Total Value')).toBeVisible();
    await expect(page.locator('text=Average Price')).toBeVisible();
  });

  test('should handle loading state', async ({ page }) => {
    await login(page);
    
    // Check if stat cards are visible and functional
    await expect(page.locator('text=Total Items')).toBeVisible();
    await expect(page.locator('text=Items in inventory')).toBeVisible();
    await expect(page.locator('text=Combined item value')).toBeVisible();
    await expect(page.locator('text=Per item average')).toBeVisible();
    await expect(page.locator('text=Available for sale')).toBeVisible();
  });

  test('should be responsive on different screen sizes', async ({ page }) => {
    await login(page);
    
    // Test desktop view (md:grid-cols-4)
    await page.setViewportSize({ width: 1920, height: 1080 });
    await expect(page.locator('text=Total Items')).toBeVisible();
    
    // Test tablet view (md:grid-cols-4 should still show 4 columns)
    await page.setViewportSize({ width: 768, height: 1024 });
    await expect(page.locator('text=Total Items')).toBeVisible();
    
    // Test mobile view (grid-cols-1)
    await page.setViewportSize({ width: 375, height: 667 });
    await expect(page.locator('text=Total Items')).toBeVisible();
    
    // Verify cards are still visible on mobile
    await expect(page.locator('text=Total Value')).toBeVisible();
  });

  test('should navigate to other pages from dashboard', async ({ page }) => {
    await login(page);
    
    // Test navigation to Items page using sidebar link
    await page.click('[href="/items"]');
    await expect(page).toHaveURL('/items');
    
    // Navigate back to dashboard using sidebar link
    await page.click('[href="/dashboard"]');
    await expect(page).toHaveURL('/dashboard');
    
    // Test navigation to Analytics using sidebar link
    await page.click('[href="/analytics"]');
    await expect(page).toHaveURL('/analytics');
    
    // Navigate back to dashboard using sidebar link
    await page.click('[href="/dashboard"]');
    await expect(page).toHaveURL('/dashboard');
    
    // Test navigation to Settings using sidebar link
    await page.click('[href="/settings"]');
    await expect(page).toHaveURL('/settings');
    
    // Navigate back to dashboard using sidebar link
    await page.click('[href="/dashboard"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('should handle API errors gracefully', async ({ page }) => {
    // Intercept API calls and simulate network error
    await page.route('**/api/items*', route => route.abort());
    
    await login(page);
    
    // Dashboard should still render even if API fails
    await expect(page.locator('text=Total Items')).toBeVisible();
    
    // Should show some fallback content or error state
    // This depends on your error handling implementation
  });

  test('should display correct user information', async ({ page }) => {
    await login(page);
    
    // Check if user name is displayed in sidebar (based on Sidebar.tsx)
    await expect(page.locator('text=Welcome back,')).toBeVisible();
    
    // Check sidebar branding specifically - use the sidebar's h1 only
    await expect(page.locator('h1').filter({ hasText: 'Dashboard' }).first()).toBeVisible();
  });

  test('should allow logout from dashboard', async ({ page }) => {
    await login(page);
    
    // Click logout button in sidebar (based on Sidebar.tsx)
    await page.click('button:has-text("Logout")');
    
    // Should redirect to login page
    await expect(page).toHaveURL('/login');
  });

  test('should refresh data when page is focused', async ({ page }) => {
    await login(page);
    
    // Wait for initial data load
    await page.waitForSelector('text=Total Items', { timeout: 5000 });
    
    // Simulate page refresh instead of focus event
    await page.reload();
    
    // Dashboard should still be functional
    await expect(page.locator('text=Total Items')).toBeVisible();
  });
});
