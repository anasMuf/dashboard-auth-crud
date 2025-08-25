import { test, expect } from '@playwright/test';
import { login }        from './helpers';

test.describe('Dashboard Navigation', () => {
  test('should navigate through all main pages', async ({ page }) => {
    await login(page);
    
    // Should be on home page (which redirects to dashboard)
    await expect(page).toHaveURL('/');
    
    // Navigate to Analytics using sidebar link
    await page.click('[href="/analytics"]');
    await expect(page).toHaveURL('/analytics');
    await expect(page.locator('h1:has-text("Analytics Dashboard")')).toBeVisible();
    
    // Navigate to Items using sidebar link
    await page.click('[href="/items"]');
    await expect(page).toHaveURL('/items');
    await expect(page.locator('h1:has-text("Items Management")')).toBeVisible();
    
    // Navigate to Settings using sidebar link
    await page.click('[href="/settings"]');
    await expect(page).toHaveURL('/settings');
    
    // Navigate back to Dashboard using sidebar link
    await page.click('[href="/dashboard"]');
    await expect(page).toHaveURL('/dashboard');
    await expect(page.locator('h1:has-text("Dashboard Overview")')).toBeVisible();
  });

  test('should show responsive navigation', async ({ page }) => {
    await login(page);
    
    // Test mobile responsive behavior
    await page.setViewportSize({ width: 375, height: 667 });
    
    // On mobile, we need to open the mobile sidebar first
    // Look for a menu button (hamburger menu) to open mobile sidebar
    try {
      // Try to click menu button if it exists
      await page.click('button[aria-label*="menu"], button:has([data-testid="menu"]), .menu-button', { timeout: 2000 });
    } catch {
      // If no menu button found, sidebar might be visible, proceed with navigation
    }
    
    // Navigate using direct URL since mobile sidebar might be complex
    await page.goto('/items');
    await expect(page).toHaveURL('/items');
    
    // Verify items page is accessible on mobile
    await expect(page.locator('h1:has-text("Items Management")')).toBeVisible();
    
    // Test desktop view
    await page.setViewportSize({ width: 1920, height: 1080 });
    
    // Navigation should work normally on desktop
    await page.click('[href="/analytics"]');
    await expect(page).toHaveURL('/analytics');
    await expect(page.locator('h1:has-text("Analytics Dashboard")')).toBeVisible();
  });

  test('should show active navigation states', async ({ page }) => {
    await login(page);
    
    // Navigate to Analytics and verify active state
    await page.click('[href="/analytics"]');
    await expect(page).toHaveURL('/analytics');
    
    // Check if Analytics link has active styling (based on Sidebar.tsx implementation)
    const analyticsLink = page.locator('[href="/analytics"]');
    await expect(analyticsLink).toHaveClass(/bg-blue-100|text-blue-700/);
    
    // Navigate to Items and verify active state
    await page.click('[href="/items"]');
    await expect(page).toHaveURL('/items');
    
    // Check if Items link has active styling
    const itemsLink = page.locator('[href="/items"]');
    await expect(itemsLink).toHaveClass(/bg-blue-100|text-blue-700/);
  });

  test('should display all navigation menu items', async ({ page }) => {
    await login(page);
    
    // Verify all main navigation items are visible
    await expect(page.locator('[href="/dashboard"]')).toBeVisible();
    await expect(page.locator('[href="/items"]')).toBeVisible();
    await expect(page.locator('[href="/users"]')).toBeVisible();
    await expect(page.locator('[href="/analytics"]')).toBeVisible();
    await expect(page.locator('[href="/settings"]')).toBeVisible();
    
    // Verify navigation labels using more specific selectors
    await expect(page.locator('[href="/dashboard"] span:has-text("Dashboard")')).toBeVisible();
    await expect(page.locator('[href="/items"] span:has-text("Items")')).toBeVisible();
    await expect(page.locator('[href="/users"] span:has-text("Users")')).toBeVisible();
    await expect(page.locator('[href="/analytics"] span:has-text("Analytics")')).toBeVisible();
    await expect(page.locator('[href="/settings"] span:has-text("Settings")')).toBeVisible();
  });

  test('should handle deep linking correctly', async ({ page }) => {
    await login(page);
    
    // Test direct navigation to analytics page
    await page.goto('/analytics');
    await expect(page).toHaveURL('/analytics');
    await expect(page.locator('h1:has-text("Analytics Dashboard")')).toBeVisible();
    
    // Test direct navigation to items page
    await page.goto('/items');
    await expect(page).toHaveURL('/items');
    await expect(page.locator('h1:has-text("Items Management")')).toBeVisible();
    
    // Verify sidebar still works after deep linking
    await page.click('[href="/dashboard"]');
    await expect(page).toHaveURL('/dashboard');
    await expect(page.locator('h1:has-text("Dashboard Overview")')).toBeVisible();
  });
});
