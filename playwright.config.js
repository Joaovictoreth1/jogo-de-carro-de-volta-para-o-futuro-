import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  workers: 1,
  timeout: 90_000,
  use: {
    baseURL: 'http://127.0.0.1:8081',
    launchOptions: {
      args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
    },
  },
  webServer: {
    command: 'python3 -m http.server 8081 --bind 127.0.0.1',
    url: 'http://127.0.0.1:8081/front%20do%20site.html',
  },
});
