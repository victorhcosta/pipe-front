import { defineConfig } from 'vitest/config';
import { storybookAngularVitest } from '@storybook/angular-vite/vitest';

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    testTimeout: 30000,
    hookTimeout: 30000,
    setupFiles: [
      './src/test-setup.ts',
      '@testing-library/jest-dom/vitest',
    ],
    include: ['src/app/components/**/*.spec.ts'],
  },
  plugins: [
    storybookAngularVitest({
      styles: ['src/styles.css'],
      zoneless: true,
    }),
  ],
});
