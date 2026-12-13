import { expect, test } from '@playwright/test';

test('sends a message and shows the reply', async ({ page }) => {
  await page.goto('/chat');

  await page.getByLabel('Your message').fill('hello');
  await page.getByRole('button', { name: 'Send' }).click();

  await expect(page.getByText('You asked: "hello"')).toBeVisible();
});

test('opens the Skills page', async ({ page }) => {
  await page.goto('/chat');

  await page.getByRole('link', { name: 'Skills', exact: true }).click();

  await expect(page.getByRole('heading', { name: 'Agent Skills' })).toBeVisible();
});