import { defineConfig } from 'vitest/config';
import { storybookAngularVitest } from '@storybook/angular-vite/vitest';

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: [
      '@testing-library/jest-dom/vitest',
    ],
    include: ['src/app/ui/button/button.spec.ts', 'src/app/ui/button/_props.test.spec.ts'],
  },
  plugins: [
    storybookAngularVitest({
      styles: ['src/styles.css'],
      zoneless: true,
    }),
  ],
});
