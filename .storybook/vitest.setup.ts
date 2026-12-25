/**
 * Setup do Vitest para executar Stories do Storybook com Angular.
 *
 * O Angular 22 roda em modo zoneless, portanto Zone.js não deve estar ativo.
 * Neutralizamos Zone caso ele seja carregado, evitando o erro
 * "This object can't be observed" ao executar as stories como testes.
 */
const globalZone = (globalThis as unknown as { Zone?: unknown }).Zone;
if (globalZone) {
  try {
    delete (globalThis as unknown as { Zone?: unknown }).Zone;
  } catch {
    // ignore
  }
}
