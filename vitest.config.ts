import { defineConfig } from 'vitest/config';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { storybookAngularVitest } from '@storybook/angular-vite/vitest';

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: [
      '.storybook/vitest.setup.ts',
      '@testing-library/jest-dom/vitest',
      './src/test-matchers.ts',
    ],
    include: ['src/**/*.spec.ts'],
  },
  plugins: [
    // Carrega as opções de build do Angular (estilos globais do Tailwind, etc.)
    // no ambiente de teste do Vitest.
    storybookAngularVitest({
      styles: ['src/styles.css'],
      zoneless: true,
    }),
    // Transforma cada story (definida em .storybook/main.ts) em um teste
    // executável pelo Vitest. Os projetos são criados automaticamente a partir
    // do campo "stories" do main.ts.
    storybookTest(),
  ],
});
