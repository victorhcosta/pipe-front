/**
 * Setup do ambiente de teste do Angular para Vitest.
 *
 * Inicializa o TestBed com o platform do Angular para que o
 * @testing-library/angular funcione corretamente com componentes standalone.
 */
import { TestBed } from '@angular/core/testing';
import {
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting,
} from '@angular/platform-browser-dynamic/testing';

TestBed.initTestEnvironment(
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting()
);
