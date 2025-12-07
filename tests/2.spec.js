import { test, expect } from '@playwright/test';

test.only('Проверка возможности заказать бургер', async ({ page }) => {
  // Переход по ссылке
  await page.goto('file:///Users/alenapleshakova/Downloads/burger-order.html');
  // Поиск по роли
  //await page.getByRole('textbox', { name: 'Имя' }).click();
  // Поиск по связке ключ-значение (возможно, это называется еще по тегу)
  await page
    .locator('[placeholder="Введите ваше имя"]')
    .fill("Алена");
  // Поиск по плейсхолдеру
  await page.getByPlaceholder('Введите ваше имя').click();
  // Поиск по тексту
  // await page.getByText('Горчица').click();
  // Поиск по лейблу
  await page.getByLabel('Горчица').click();
  // Поиск по css id
  await page.locator('#burgerType').selectOption('spicy');
  // Поиск по классу
  await page.locator('.radio-group', { hasText: "Маленький" }).click()
});