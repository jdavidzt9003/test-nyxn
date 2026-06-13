/// <reference types="node" />

import { test as setup, expect } from '@playwright/test';
import path from 'path';

declare const process: { env: { [key: string]: string | undefined } };

const __filename = decodeURIComponent(new URL(import.meta.url).pathname);
const __dirname = path.dirname(__filename);

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('authenticate', async ({ page }) => {
  await page.goto('/login');

  await page.fill('#user', process.env.QA_USER ?? 'admin');
  await page.fill('#password', process.env.QA_PASSWORD ?? 'admin123');
  await page.click('button[type=submit]');

  await page.waitForURL('/dashboard');

  await expect(page.locator('[data-testid="user-menu"]')).toBeVisible();

  await page.context().storageState({ path: authFile });
});