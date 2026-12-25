/**
 * Setup do ambiente de teste do Angular para Vitest.
 *
 * Inicializa o TestBed com o platform do Angular para que o
 * @testing-library/angular funcione corretamente com componentes standalone.
 * Registra os matchers do @testing-library/jest-dom
 * (toBeInTheDocument, toBeChecked, toBeDisabled, toHaveAttribute, etc.)
 * para que estejam disponíveis em todos os specs.
 */
import { TestBed } from '@angular/core/testing';
import {
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting,
} from '@angular/platform-browser-dynamic/testing';

import '@testing-library/jest-dom/vitest';

TestBed.initTestEnvironment(
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting()
);
