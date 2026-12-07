import { defineConfig } from 'vitest/config';

// Tests unitaires de tout le dépôt : app (modules sans React Native), gateway, services.
export default defineConfig({
  test: {
    include: ['{apps,services}/*/src/**/*.test.ts', 'gateway/src/**/*.test.ts'],
  },
});
