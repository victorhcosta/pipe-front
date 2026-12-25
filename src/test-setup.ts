/**
 * Setup do ambiente de teste do Angular para Vitest.
 *
 * Registra os matchers do @testing-library/jest-dom
 * (toBeInTheDocument, toBeChecked, toBeDisabled, toHaveAttribute, etc.)
 * para que estejam disponíveis em todos os specs.
 *
 * O TestBed é inicializado automaticamente pelo @testing-library/angular
 * ao chamar render(), portanto não inicializamos aqui novamente para evitar
 * double-init que quebra a cadeia de setupFiles do Vitest.
 */
import '@testing-library/jest-dom/vitest';
