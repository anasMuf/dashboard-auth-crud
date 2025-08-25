import { test, expect } from '@playwright/test';
import { login }        from './helpers';

test.describe('System Configuration', () => {
  test('should display system configuration page', async ({ page }) => {
    await login(page);
    
    // Navigate to Settings page using sidebar link
    await page.click('[href="/settings"]');
    await expect(page).toHaveURL('/settings');
    
    // Verify page title first
    await expect(page.locator('h1:has-text("System Configuration")')).toBeVisible();
    
    // Wait for page to fully load and check description with more time
    await page.waitForLoadState('networkidle');
    await expect(page.locator('text=Manage system settings, security, and database configurations')).toBeVisible({ timeout: 10000 });
    
    // Verify system configuration card is present - use most specific selector
    await expect(page.locator('[data-slot="card-header"]:has-text("System Configuration")').first()).toBeVisible();
    await expect(page.locator('text=Configure general system settings and preferences')).toBeVisible();
  });

  test('should toggle maintenance mode', async ({ page }) => {
    await login(page);
    
    // Navigate to Settings page using sidebar link
    await page.click('[href="/settings"]');
    await expect(page).toHaveURL('/settings');
    
    // Find maintenance mode toggle button using more specific selector
    const maintenanceToggle = page.locator('text=Maintenance Mode').locator('..').locator('..').locator('button').first();
    
    // Verify button is visible and clickable
    await expect(maintenanceToggle).toBeVisible();
    
    // Get initial state
    const initialState = await maintenanceToggle.textContent();
    
    // Toggle maintenance mode
    await maintenanceToggle.click();
    
    // Verify button text changed
    const newState = await maintenanceToggle.textContent();
    expect(newState).not.toBe(initialState);
  });

  test('should update site name', async ({ page }) => {
    await login(page);
    
    // Navigate to Settings page using sidebar link
    await page.click('[href="/settings"]');
    await expect(page).toHaveURL('/settings');
    
    // Find site name input
    const siteNameInput = page.locator('input[id="siteName"]');
    await expect(siteNameInput).toBeVisible();
    
    // Clear and update site name
    await siteNameInput.clear();
    await siteNameInput.fill('Updated Dashboard App');
    
    // Save changes
    await page.click('button:has-text("Save System Settings")');
    
    // Wait for success notification
    await expect(page.locator('text=System configuration updated successfully!')).toBeVisible({ timeout: 5000 });
  });

  test('should toggle user registration', async ({ page }) => {
    await login(page);
    
    // Navigate to Settings page using sidebar link
    await page.click('[href="/settings"]');
    await expect(page).toHaveURL('/settings');
    
    // Find user registration toggle button using more specific selector
    const registrationToggle = page.locator('text=User Registration').locator('..').locator('..').locator('button').first();
    
    // Verify button is visible and clickable
    await expect(registrationToggle).toBeVisible();
    
    // Get initial state
    const initialState = await registrationToggle.textContent();
    
    // Toggle user registration
    await registrationToggle.click();
    
    // Verify button text changed
    const newState = await registrationToggle.textContent();
    expect(newState).not.toBe(initialState);
  });

  test('should update maximum users setting', async ({ page }) => {
    await login(page);
    
    // Navigate to Settings page using sidebar link
    await page.click('[href="/settings"]');
    await expect(page).toHaveURL('/settings');
    
    // Find maximum users input
    const maxUsersInput = page.locator('input[id="maxUsers"]');
    await expect(maxUsersInput).toBeVisible();
    
    // Update maximum users
    await maxUsersInput.clear();
    await maxUsersInput.fill('1500');
    
    // Save changes
    await page.click('button:has-text("Save System Settings")');
    
    // Wait for success notification
    await expect(page.locator('text=System configuration updated successfully!')).toBeVisible({ timeout: 5000 });
  });

  test('should update backup frequency', async ({ page }) => {
    await login(page);
    
    // Navigate to Settings page using sidebar link
    await page.click('[href="/settings"]');
    await expect(page).toHaveURL('/settings');
    
    // Find backup frequency select
    const backupSelect = page.locator('select[id="backupFrequency"]');
    await expect(backupSelect).toBeVisible();
    
    // Change backup frequency
    await backupSelect.selectOption('weekly');
    
    // Save changes
    await page.click('button:has-text("Save System Settings")');
    
    // Wait for success notification
    await expect(page.locator('text=System configuration updated successfully!')).toBeVisible({ timeout: 5000 });
  });

  test('should display all form fields', async ({ page }) => {
    await login(page);
    
    // Navigate to Settings page using sidebar link
    await page.click('[href="/settings"]');
    await expect(page).toHaveURL('/settings');
    
    // Check if all form fields are visible
    await expect(page.locator('text=Site Name')).toBeVisible();
    await expect(page.locator('input[id="siteName"]')).toBeVisible();
    
    await expect(page.locator('text=Site Description')).toBeVisible();
    await expect(page.locator('input[id="siteDescription"]')).toBeVisible();
    
    await expect(page.locator('text=Maximum Users')).toBeVisible();
    await expect(page.locator('input[id="maxUsers"]')).toBeVisible();
    
    await expect(page.locator('text=Backup Frequency')).toBeVisible();
    await expect(page.locator('select[id="backupFrequency"]')).toBeVisible();
    
    // Check toggle settings using more specific selectors
    await expect(page.locator('text=Maintenance Mode')).toBeVisible();
    await expect(page.locator('label:has-text("User Registration")')).toBeVisible();
    
    // Check save button
    await expect(page.locator('button:has-text("Save System Settings")')).toBeVisible();
  });

  test('should be responsive on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    await login(page);
    
    // Navigate to Settings page using sidebar link (use goto for mobile)
    await page.goto('/settings');
    await expect(page).toHaveURL('/settings');
    
    // Check if main content is accessible on mobile
    await expect(page.locator('h1:has-text("System Configuration")')).toBeVisible();
    await expect(page.locator('text=Configure general system settings and preferences')).toBeVisible();
    
    // Verify form fields are still accessible on mobile
    await expect(page.locator('input[id="siteName"]')).toBeVisible();
    await expect(page.locator('button:has-text("Save System Settings")')).toBeVisible();
  });
});
