import type { Meta, StoryObj } from "@storybook/angular-vite";

import { InputComponent } from "./input.component";

const meta: Meta<InputComponent> = {
	title: "Components/Primitives/Input",
	component: InputComponent,
	tags: ["autodocs"],
	argTypes: {
		type: {
			control: "select",
			options: [
				"text",
				"email",
				"password",
				"number",
				"search",
				"tel",
				"url",
				"date",
				"datetime-local",
				"time",
				"week",
				"month",
			],
			description: "Native input type",
		},
		appearance: {
			control: "select",
			options: ["full-border", "underline"],
			description: "Border treatment of the field",
		},
		size: {
			control: "select",
			options: ["xs", "sm", "default", "lg", "full"],
			description: "Field height, padding, and value text size",
		},
		value: { control: "text", description: "Controlled value" },
		placeholder: { control: "text", description: "Hint text" },
		label: { control: "text", description: "Visible label" },
		description: { control: "text", description: "Helper text" },
		error: { control: "text", description: "Error message" },
		name: { control: "text", description: "Form field name" },
		autocomplete: { control: "text", description: "Native autocomplete" },
		inputMode: { control: "text", description: "Virtual keyboard hint" },
		leadingIcon: { control: "boolean", description: "Decorative leading icon" },
		trailingIcon: { control: "boolean", description: "Decorative trailing icon" },
		showPasswordToggle: {
			control: "boolean",
			description: "Password visibility toggle",
		},
		showStepper: { control: "boolean", description: "Number stepper controls" },
		loading: { control: "boolean", description: "Inline loading spinner" },
		disabled: { control: "boolean", description: "Native disabled" },
		readonly: { control: "boolean", description: "Native readonly" },
		required: { control: "boolean", description: "Native required" },
		onChange: { action: "changed", description: "Value change handler" },
	},
	args: {
		type: "text",
		appearance: "full-border",
		size: "default",
		value: "",
		placeholder: "Digite aqui",
		label: "Nome completo",
		description: "",
		error: "",
		name: "name",
		autocomplete: "off",
		inputMode: "",
		leadingIcon: false,
		trailingIcon: false,
		showPasswordToggle: false,
		showStepper: false,
		loading: false,
		disabled: false,
		readonly: false,
		required: false,
	},
};

export default meta;
type Story = StoryObj<InputComponent>;

export const Default: Story = {
	args: { label: "Nome completo", placeholder: "Digite seu nome" },
};

export const Email: Story = {
	args: {
		type: "email",
		label: "E-mail",
		placeholder: "voce@exemplo.com",
		autocomplete: "email",
		leadingIcon: true,
	},
};

export const Password: Story = {
	args: {
		type: "password",
		label: "Senha",
		placeholder: "Mínimo de 8 caracteres",
		autocomplete: "new-password",
		showPasswordToggle: true,
	},
};

export const NumberWithStepper: Story = {
	args: {
		type: "number",
		label: "Anos de experiência",
		value: "3",
		showStepper: true,
		inputMode: "decimal",
	},
};

export const Underline: Story = {
	args: {
		appearance: "underline",
		label: "Cargo desejado",
		placeholder: "",
	},
};

export const Invalid: Story = {
	args: {
		label: "E-mail",
		type: "email",
		value: "invalido",
		error: "E-mail inválido",
	},
};

export const Loading: Story = {
	args: { label: "Empresa", loading: true, description: "Buscando dados…" },
};

export const Disabled: Story = {
	args: { label: "Nome completo", value: "Ana Souza", disabled: true },
};
