import { describe, it, expect, beforeEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { render, screen, fireEvent } from '@testing-library/angular';
import { LucideAngularModule, Save } from 'lucide-angular';
import '@testing-library/jest-dom';
import { DemoButton } from './button.component';

TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());

beforeEach(() => {
  TestBed.resetTestingModule();
});

describe('DemoButton (render)', () => {
  it('renderiza o label via componentProperties', async () => {
    await render(DemoButton, {
      imports: [LucideAngularModule],
      componentProperties: {
        label: 'Candidatar-se',
        variant: 'primary',
        disabled: false,
        icon: null,
      },
    });
    const button = screen.getByRole('button', { name: 'Candidatar-se' });
    expect(button).toBeInTheDocument();
  });

  it('renderiza o ícone quando fornecido', async () => {
    await render(DemoButton, {
      imports: [LucideAngularModule.pick({ Save })],
      componentProperties: {
        label: 'Salvar',
        variant: 'primary',
        disabled: false,
        icon: 'Save',
      },
    });
    const button = screen.getByRole('button', { name: /salvar/i });
    expect(button.querySelector('lucide-angular')).toBeInTheDocument();
  });

  it('não renderiza ícone quando não fornecido', async () => {
    await render(DemoButton, {
      imports: [LucideAngularModule],
      componentProperties: {
        label: 'Acessar',
        variant: 'primary',
        disabled: false,
        icon: null,
      },
    });
    const button = screen.getByRole('button', { name: 'Acessar' });
    expect(button.querySelector('lucide-angular')).toBeNull();
  });

  it('desabilita o botão quando disabled é true', async () => {
    await render(DemoButton, {
      imports: [LucideAngularModule],
      componentProperties: {
        label: 'Arquivado',
        variant: 'primary',
        disabled: true,
        icon: null,
      },
    });
    const button = screen.getByRole('button', { name: 'Arquivado' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-disabled', 'true');
  });

  it('emite o evento click ao clicar', async () => {
    let clicked = false;
    const { fixture } = await render(DemoButton, {
      imports: [LucideAngularModule],
      componentProperties: {
        label: 'Clique aqui',
        variant: 'primary',
        disabled: false,
        icon: null,
      },
    });
    fixture.componentRef.instance.click.subscribe(() => {
      clicked = true;
    });
    const button = screen.getByRole('button', { name: 'Clique aqui' });
    fireEvent.click(button);
    expect(clicked).toBe(true);
  });

  it('não emite click quando o botão está desabilitado', async () => {
    let clicked = false;
    const { fixture } = await render(DemoButton, {
      imports: [LucideAngularModule],
      componentProperties: {
        label: 'Bloqueado',
        variant: 'primary',
        disabled: true,
        icon: null,
      },
    });
    fixture.componentRef.instance.click.subscribe(() => {
      clicked = true;
    });
    const button = screen.getByRole('button', { name: 'Bloqueado' });
    fireEvent.click(button);
    expect(clicked).toBe(false);
  });
});
