/**
 * Re-exporta os matchers do @testing-library/jest-dom como bindings nomeados,
 * compatíveis com o compilador do Angular (que rejeita side-effect imports
 * e namespace imports).
 *
 * Cada spec que usar matchers do jest-dom deve importá-los daqui e fazer
 * expect.extend({ ... }) no topo do arquivo.
 */
export {
	toAppearAfter,
	toAppearBefore,
	toBeChecked,
	toBeDisabled,
	toBeEmpty,
	toBeEmptyDOMElement,
	toBeEnabled,
	toBeInTheDOM,
	toBeInTheDocument,
	toBeInvalid,
	toBePartiallyChecked,
	toBePartiallyPressed,
	toBePressed,
	toBeRequired,
	toBeValid,
	toBeVisible,
	toContainAnyByAltText,
	toContainAnyByDisplayValue,
	toContainAnyByLabelText,
	toContainAnyByPlaceholderText,
	toContainElement,
	toContainHTML,
	toHaveAttribute,
	toHaveClass,
	toHaveComputedStyle,
	toHaveFocus,
	toHaveFormValues,
	toHaveStyle,
	toHaveTextContent,
	toHaveValue,
	toHaveValues,
	toMatchStyle,
	toPartiallyHaveAttribute,
	toPartiallyHaveStyle,
} from '@testing-library/jest-dom/dist/matchers';
