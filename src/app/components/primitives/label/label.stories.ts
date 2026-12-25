import type { Meta, StoryObj } from "@storybook/angular-vite";

import { LabelComponent } from "./label.component";

const meta: Meta<LabelComponent> = {
	title: "Components/Primitives/Label",
	component: LabelComponent,
	tags: ["autodocs"],
	argTypes: {
		htmlFor: {
			control: "text",
			description: "Id of the control this label describes",
		},
		required: {
			control: "boolean",
			description: "Shows the danger asterisk",
		},
		optional: {
			control: "boolean",
			description: "Shows the optional hint",
		},
		withInfo: {
			control: "boolean",
			description: "Shows a trailing info icon",
		},
		size: {
			control: "select",
			options: ["sm", "default", "lg"],
			description: "Label text and marker scale",
		},
		children: {
			control: "text",
			description: "Visible label text and accessible name",
		},
		disabled: {
			control: "boolean",
			description: "Muted label when the associated control is disabled",
		},
		element: {
			control: "select",
			options: ["label", "span"],
			description: "Native label, or span for non-input controls",
		},
	},
	args: {
		htmlFor: "",
		required: false,
		optional: false,
		withInfo: false,
		size: "default",
		children: "Email",
		disabled: false,
		element: "label",
	},
};

export default meta;
type Story = StoryObj<LabelComponent>;

export const Default: Story = {};

export const Required: Story = {
	args: {
		htmlFor: "password",
		required: true,
		children: "Senha",
	},
};

export const Optional: Story = {
	args: {
		htmlFor: "phone",
		optional: true,
		children: "Telefone",
	},
};

export const WithInfo: Story = {
	args: {
		htmlFor: "cpf",
		withInfo: true,
		children: "CPF",
	},
};

export const Disabled: Story = {
	args: {
		htmlFor: "company",
		disabled: true,
		children: "Empresa",
	},
};
