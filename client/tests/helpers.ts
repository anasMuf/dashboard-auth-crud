import { expect, type Page } from '@playwright/test';

export async function login(page: Page) {
  await page.goto('/login');
  await page.fill('input[placeholder="email"]', 'anasmufti95@gmail.com');
  await page.fill('input[placeholder="password"]', 'password');
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL('/', { timeout: 10000 });
}
