import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  // Arrange предусловие
  await page.goto('https://todomvc.com/examples/vue/dist/#/');

  // Act шаги
  await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('тестовая тудушка');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).click();

  // Assert ожидаемое поведение
  await expect(page.getByText('тестовая тудушка')).toBeVisible();
  await expect(page.getByText('AllActiveCompleted')).toBeVisible();

  // todo добавить проверку изменения счетчика
});