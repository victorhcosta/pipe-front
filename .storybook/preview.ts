import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { applicationConfig, type Preview } from '@storybook/angular-vite';

// Carrega os estilos globais da aplicação (Tailwind + design tokens do pipe).
import '../src/styles.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      element: '#storybook-root',
    },
    docs: {
      autodocs: true,
    },
    backgrounds: {
      default: 'light',
      values: [
        {
          name: 'light',
          color: 'var(--background)',
        },
        {
          name: 'dark',
          color: 'var(--color-neutral-950)',
        },
      ],
    },
  },
  decorators: [
    applicationConfig({
      providers: [provideNoopAnimations()],
    }),
  ],
};

export default preview;
