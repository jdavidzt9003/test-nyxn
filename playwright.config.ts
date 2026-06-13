import { defineConfig, devices } from '@playwright/test';
declare const process: any;

/**
 * RETO 1 - Optimización de Sesión
 * --------------------------------
 * Se define un proyecto "setup" que se ejecuta UNA sola vez antes de la suite.
 * Genera el storageState (cookies + localStorage) y lo guarda en disco.
 *
 * Los demás proyectos declaran `dependencies: ['setup']` y cargan ese
 * storageState mediante `use.storageState`. De esta forma, ningún spec
 * necesita hacer login gráfico: la sesión ya viene "inyectada" en el
 * contexto del navegador antes de que el test arranque.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: 1,
  reporter: 'html',

  use: {
    baseURL: process.env.BASE_URL ?? 'https://app.nyxn.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    // 1) Proyecto de autenticación (corre primero)
    {
      name: 'setup',
      testMatch: /global\.setup\.ts/,
    },

    // 2) Proyectos de tests "normales" que reutilizan la sesión ya autenticada
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },

    // 3) Proyecto dedicado a pruebas de API (no necesita storageState de UI)
    {
      name: 'api',
      testDir: './tests/api',
      use: {
        baseURL: process.env.API_BASE_URL ?? 'https://api.nyxn.com',
      },
    },
  ],
});