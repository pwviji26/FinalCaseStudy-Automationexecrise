import { test, expect } from '@playwright/test';

test.describe('TodoMVC demo', () => {
  test('Navigate to demo.playwright.dev/todomvc and add todo items', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc', {
      waitUntil: 'load',
      timeout: 60000,
    });

    const todoInput = page.locator('.new-todo');
    await expect(todoInput).toBeVisible();

    const items = ['Buy milk', 'Write tests', 'Read book'];
    for (const item of items) {
      await todoInput.fill(item);
      await todoInput.press('Enter');
    }

    const todoLabels = page.locator('.todo-list li label');
    await expect(todoLabels).toHaveCount(items.length);
    await expect(todoLabels.nth(0)).toHaveText(items[0]);
    await expect(todoLabels.nth(1)).toHaveText(items[1]);
    await expect(todoLabels.nth(2)).toHaveText(items[2]);
  });
});
