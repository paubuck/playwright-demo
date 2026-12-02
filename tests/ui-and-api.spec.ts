import { test, expect } from '@playwright/test';

test.describe('UI and API demo', () => {
  test('UI: add and complete a todo', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');

    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill('Validate IVR fallback path');
    await input.press('Enter');

    await expect(page.getByTestId('todo-title')).toHaveText('Validate IVR fallback path');

    await page.getByRole('checkbox', { name: 'Toggle Todo' }).check();
    await expect(page.getByTestId('todo-item')).toHaveClass(/completed/);
  });

  test('API: GET returns the expected post', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toMatchObject({ id: 1, userId: 1 });
    expect(body.title).toBeTruthy();
  });

  test('API: POST creates a resource', async ({ request }) => {
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
      data: { title: 'test contact', body: 'queue validation', userId: 1 },
    });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.title).toBe('test contact');
    expect(body.id).toBeDefined();
  });
});