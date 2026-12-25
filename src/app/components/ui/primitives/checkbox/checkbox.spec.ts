import { signal } from "@angular/core";
import { provideNoopAnimations } from "@angular/platform-browser/animations";

import { render, screen } from "@testing-library/angular";
import userEvent from "@testing-library/user-event";

import {

import { expect } from "vitest";
import {
  toBeInTheDocument,
  toBeChecked,
  toBeDisabled,
  toHaveAttribute,
  toBeVisible,
  toBeEnabled,
  toContainHTML,
  toHaveClass,
  toHaveTextContent,
  toContainElement,
} from "./test-matchers";

expect.extend({
  toBeInTheDocument,
  toBeChecked,
  toBeDisabled,
  toHaveAttribute,
  toBeVisible,
  toBeEnabled,
  toContainHTML,
  toHaveClass,
  toHaveTextContent,
  toContainElement,
});

	CheckboxComponent,
	type CheckboxSize,
	type CheckboxVariant,
} from "./checkbox.component";

describe("CheckboxComponent", () => {
	async function setup(
		props: {
			checked?: boolean;
			indeterminate?: boolean;
			size?: CheckboxSize;
			variant?: CheckboxVariant;
			label?: string;
			description?: string;
			error?: string;
			name?: string;
			value?: string;
			required?: boolean;
			disabled?: boolean;
			onCheckedChange?: (checked: boolean) => void;
		} = {},
	) {
		return render(CheckboxComponent, {
			componentProperties: {
				checked: signal(props.checked ?? false),
				indeterminate: signal(props.indeterminate ?? false),
				size: signal(props.size ?? "default"),
				variant: signal(props.variant ?? "default"),
				label: signal(props.label ?? ""),
				description: signal(props.description ?? ""),
				error: signal(props.error ?? ""),
				name: signal(props.name ?? ""),
				value: signal(props.value ?? "on"),
				required: signal(props.required ?? false),
				disabled: signal(props.disabled ?? false),
				onCheckedChange: { emit: props.onCheckedChange ?? (() => {}) },
			} as never,
			providers: [provideNoopAnimations()],
		});
	}

	it("should render an unchecked checkbox with its label when rendered", async () => {
		await setup({ label: "Aceito os termos" });

		const checkbox = screen.getByRole("checkbox", { name: /Aceito os termos/ });
		expect(checkbox).toBeInTheDocument();
		expect(checkbox).not.toBeChecked();
	});

	it("should render a checked checkbox when checked is true", async () => {
		await setup({ label: "Aceito os termos", checked: true });

		expect(
			screen.getByRole("checkbox", { name: /Aceito os termos/ }),
		).toBeChecked();
	});

	it("should set the indeterminate property when indeterminate is true", async () => {
		await setup({ label: "Selecionar todos", indeterminate: true });

		const checkbox = screen.getByRole("checkbox", {
			name: /Selecionar todos/,
		}) as HTMLInputElement;
		expect(checkbox.indeterminate).toBe(true);
	});

	it("should render the description when variant is described", async () => {
		await setup({
			variant: "described",
			label: "Compartilhar perfil",
			description: "Recrutadores podem ver seu perfil.",
		});

		expect(
			screen.getByText("Recrutadores podem ver seu perfil."),
		).toBeInTheDocument();
	});

	it("should render the error message when error is provided", async () => {
		await setup({ label: "Aceito os termos", error: "Obrigatório" });

		expect(screen.getByText("Obrigatório")).toBeInTheDocument();
	});

	it("should disable the checkbox when disabled is true", async () => {
		await setup({ label: "Aceito os termos", disabled: true });

		expect(
			screen.getByRole("checkbox", { name: /Aceito os termos/ }),
		).toBeDisabled();
	});

	it("should emit the next checked state when the checkbox is clicked", async () => {
		const user = userEvent.setup();
		const onCheckedChange = vi.fn();
		await setup({ label: "Aceito os termos", onCheckedChange });

		await user.click(screen.getByRole("checkbox", { name: /Aceito os termos/ }));
		expect(onCheckedChange).toHaveBeenCalledWith(true);
	});
});
