import { defineConfig } from 'vitest/config';

// Tests unitaires de tout le dépôt : web app, gateway, services.
export default defineConfig({
  test: {
    include: ['{apps,services}/*/src/**/*.test.ts', 'gateway/src/**/*.test.ts'],
  },
});
