import { signal } from "@angular/core";
import { provideNoopAnimations } from "@angular/platform-browser/animations";

import { fireEvent, render, screen } from "@testing-library/angular";
import userEvent from "@testing-library/user-event";

import {

	InputComponent,
	type InputAppearance,
	type InputSize,
	type InputType,
} from "./input.component";

describe("InputComponent", () => {
	async function setup(
		props: {
			type?: InputType;
			appearance?: InputAppearance;
			size?: InputSize;
			value?: string;
			placeholder?: string;
			label?: string;
			description?: string;
			error?: string;
			name?: string;
			showPasswordToggle?: boolean;
			showStepper?: boolean;
			loading?: boolean;
			disabled?: boolean;
			readonly?: boolean;
			required?: boolean;
			onChange?: (value: string) => void;
		} = {},
	) {
		return render(InputComponent, {
			componentProperties: {
				type: signal(props.type ?? "text"),
				appearance: signal(props.appearance ?? "full-border"),
				size: signal(props.size ?? "default"),
				value: signal(props.value ?? ""),
				placeholder: signal(props.placeholder ?? ""),
				label: signal(props.label ?? ""),
				description: signal(props.description ?? ""),
				error: signal(props.error ?? ""),
				name: signal(props.name ?? ""),
				autocomplete: signal("off"),
				inputMode: signal(""),
				leadingIcon: signal(false),
				trailingIcon: signal(false),
				showPasswordToggle: signal(props.showPasswordToggle ?? false),
				showStepper: signal(props.showStepper ?? false),
				loading: signal(props.loading ?? false),
				disabled: signal(props.disabled ?? false),
				readonly: signal(props.readonly ?? false),
				required: signal(props.required ?? false),
				onChange: { emit: props.onChange ?? (() => {}) },
			} as never,
			providers: [provideNoopAnimations()],
		});
	}

	it("should render a text input with its label when rendered with defaults", async () => {
		await setup({ label: "Nome completo" });

		const input = screen.getByLabelText("Nome completo");
		expect(input).toBeTruthy();
		expect(input.getAttribute("type")).toBe("text");
	});

	it("should render an input with the provided native type when type is email", async () => {
		await setup({ label: "E-mail", type: "email" });

		expect(screen.getByLabelText("E-mail").getAttribute("type")).toBe("email");
	});

	it("should render the description text when description is provided", async () => {
		await setup({ label: "Empresa", description: "Nome da empresa" });

		expect(screen.getByText("Nome da empresa")).toBeTruthy();
	});

	it("should show the error and mark the input invalid when error is provided", async () => {
		await setup({ label: "E-mail", error: "E-mail inválido" });

		expect(screen.getByText("E-mail inválido")).toBeTruthy();
		expect(screen.getByLabelText("E-mail").getAttribute("aria-invalid")).toBe(
			"true",
		);
	});

	it("should disable the input when disabled is true", async () => {
		await setup({ label: "Nome completo", disabled: true });

		expect(
			(screen.getByLabelText("Nome completo") as HTMLInputElement)
				.disabled,
		).toBe(true);
	});

	it("should render the input as readonly when readonly is true", async () => {
		await setup({ label: "Nome completo", readonly: true });

		expect(
			screen.getByLabelText("Nome completo").getAttribute("readonly"),
		).toBeTruthy();
	});

	it("should toggle password visibility when the visibility button is clicked", async () => {
		const user = userEvent.setup();
		await setup({
			label: "Senha",
			type: "password",
			showPasswordToggle: true,
		});

		const input = screen.getByLabelText("Senha");
		expect(input.getAttribute("type")).toBe("password");

		await user.click(screen.getByRole("button", { name: "Mostrar senha" }));
		expect(input.getAttribute("type")).toBe("text");
		expect(
			screen.getByRole("button", { name: "Ocultar senha" }),
		).toBeTruthy();
	});

	it("should emit the typed value when the user types in the input", async () => {
		const onChange = vi.fn();
		await setup({ label: "Nome completo", onChange });

		const input = screen.getByLabelText("Nome completo");
		fireEvent.input(input, { target: { value: "Ana" } });

		expect(onChange).toHaveBeenCalledWith("Ana");
	});
});
