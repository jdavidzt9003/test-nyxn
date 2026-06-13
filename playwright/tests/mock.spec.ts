import { test, expect, Page, Locator } from '@playwright/test';
import { OrdersPage } from '../pages/OrdersPage'


test.describe('Órdenes corporativas - manejo de errores de red', () => {
  test('muestra la alerta controlada de NYXN cuando el backend responde 503', async ({ page }) => {
    await page.route('**/api/v1/orders**', async (route) => {
      await route.fulfill({
        status: 503,
        contentType: 'application/json',
        body: JSON.stringify({
          error: 'Service Unavailable',
          message: 'El servicio de órdenes no está disponible en este momento.',
        }),
      });
    });

    const ordersPage = new OrdersPage(page);
    await ordersPage.goto();

    await expect(ordersPage.errorAlert).toBeVisible();
    await expect(ordersPage.errorAlert).toContainText(/no disponible|servicio no disponible/i);
 
    await expect(ordersPage.ordersTable).toBeHidden();
  });
});