import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { LucideAngularModule, ArrowRight, Save, Archive } from 'lucide-angular';
import { DemoButton } from './button.component';

export default {
  title: 'UI/Button',
  component: DemoButton,
  decorators: [
    moduleMetadata({
      imports: [DemoButton, LucideAngularModule.pick({ ArrowRight, Save, Archive })],
    }),
  ],
  tags: ['autodocs'],
  argTypes: {
    variant: {
      options: ['primary', 'accent', 'outline'],
      control: { type: 'select' },
    },
    icon: {
      control: { type: 'text' },
    },
  },
} as Meta<DemoButton>;

type Story = StoryObj<DemoButton>;

export const Primary: Story = {
  args: {
    label: 'Candidatar-se',
    variant: 'primary',
    disabled: false,
    icon: 'ArrowRight',
  },
};

export const Outline: Story = {
  args: {
    label: 'Salvar rascunho',
    variant: 'outline',
    disabled: false,
    icon: 'Save',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Arquivado',
    variant: 'primary',
    disabled: true,
    icon: 'Archive',
  },
};

export const WithoutIcon: Story = {
  args: {
    label: 'Acessar vaga',
    variant: 'accent',
    disabled: false,
    icon: null,
  },
};
