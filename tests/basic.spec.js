import { test, expect } from '@playwright/test';

test.describe('VibeCoding App - Basic Flow', () => {
  test('should load the app and display Welcome screen', async ({ page }) => {
    await page.goto('/');
    
    // Check if Welcome screen is visible
    const badge = page.locator('.badge');
    await expect(badge).toContainText('בחירת מקצוע');
    
    const heading = page.locator('h1');
    await expect(heading).toContainText('איזה מקצוע מתאים לך?');
    
    const startButton = page.locator('button').filter({ hasText: 'התחל' });
    await expect(startButton).toBeVisible();
  });

  test('should start questionnaire when Start button is clicked', async ({ page }) => {
    await page.goto('/');
    
    const startButton = page.locator('button').filter({ hasText: 'התחל' });
    await startButton.click();
    
    // Should navigate to questionnaire
    // Wait for question to appear
    const questionText = page.locator('text=האם אתה אוהב לפתור בעיות מורכבות');
    await expect(questionText).toBeVisible();
  });

  test('should display no console errors on initial load', async ({ page }) => {
    const errors = [];
    
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    
    await page.goto('/');
    
    // Give it a moment to ensure no errors occur
    await page.waitForTimeout(1000);
    
    expect(errors).toHaveLength(0);
  });
});
