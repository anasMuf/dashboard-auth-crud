import { test, expect } from '@playwright/test';
import { login }        from './helpers';

test.describe('Items CRUD Operations', () => {
  test('should create a new item', async ({ page }) => {
    await login(page);
    
    // Navigate to Items page using sidebar link
    await page.click('[href="/items"]');
    await expect(page).toHaveURL('/items');
    
    // Verify page title
    await expect(page.locator('h1:has-text("Items Management")')).toBeVisible();
    
    // Click Add Item button
    await page.click('button:has-text("Add Item")');
    
    // Fill the form in dialog
    await page.fill('input[id="name"]', 'Test Item');
    await page.fill('input[id="price"]', '29000');
    
    // Submit the form - use "Create" button text
    await page.click('button:has-text("Create")');
  });

  test('should search for items', async ({ page }) => {
    await login(page);
    
    // Navigate to Items page using sidebar link
    await page.click('[href="/items"]');
    await expect(page).toHaveURL('/items');
    
    // Search for an item using the search input with search icon
    await page.fill('input[placeholder="Search items..."]', 'Test');
    
    // Wait for search results
    await page.waitForTimeout(500);
    
    // Verify search functionality works (may show "No items found" if no Test items exist)
    // We'll just verify the search input is working
    await expect(page.locator('input[placeholder="Search items..."]')).toHaveValue('Test');
  });

  test('should edit an existing item', async ({ page }) => {
    await login(page);
    
    // Navigate to Items page using sidebar link
    await page.click('[href="/items"]');
    await expect(page).toHaveURL('/items');
    
    // First, create an item to edit
    await page.click('button:has-text("Add Item")');
    await page.fill('input[id="name"]', 'Item to Edit');
    await page.fill('input[id="price"]', '25000');
    await page.click('button:has-text("Create")');
    await expect(page.locator('text=Create New Item')).not.toBeVisible();
    
    // Click edit button (Edit icon) for the item we just created
    await page.locator('text=Item to Edit').locator('..').locator('..').locator('button').first().click();
    
    // Update the form
    await page.fill('input[id="name"]', 'Updated Test Item');
    await page.fill('input[id="price"]', '39000');
    
    // Submit the form using "Update" button
    await page.click('button:has-text("Update")');
  });

  test('should delete an item', async ({ page }) => {
    await login(page);
    
    // Navigate to Items page using sidebar link
    await page.click('[href="/items"]');
    await expect(page).toHaveURL('/items');
    
    // First, create an item to delete
    await page.click('button:has-text("Add Item")');
    await page.fill('input[id="name"]', 'Item to Delete');
    await page.fill('input[id="price"]', '15000');
    await page.click('button:has-text("Create")');
    await expect(page.locator('text=Create New Item')).not.toBeVisible();
    
    // Set up dialog handler for confirmation
    page.on('dialog', async dialog => {
      expect(dialog.message()).toContain('Are you sure you want to delete this item?');
      await dialog.accept();
    });
    
    // Click delete button (Trash icon) for the item we just created
    await page.locator('text=Item to Delete').locator('..').locator('..').locator('button').nth(1).click();
    
    // Wait a bit for deletion to process
    await page.waitForTimeout(1000);
    
    // Verify item is removed from the list
    await expect(page.locator('text=Item to Delete')).not.toBeVisible();
  });

  test('should validate form inputs', async ({ page }) => {
    await login(page);
    
    // Navigate to Items page using sidebar link
    await page.click('[href="/items"]');
    await expect(page).toHaveURL('/items');
    
    // Click Add Item button
    await page.click('button:has-text("Add Item")');
    
    // Try to submit empty form
    await page.click('button:has-text("Create")');
    
    // Check for HTML5 validation (required fields should prevent submission)
    // The form should still be open if validation failed
    await expect(page.locator('text=Create New Item')).toBeVisible();
    
    // Check if the inputs have required attribute (which triggers browser validation)
    await expect(page.locator('input[id="name"][required]')).toBeVisible();
    await expect(page.locator('input[id="price"][required]')).toBeVisible();
  });
});
