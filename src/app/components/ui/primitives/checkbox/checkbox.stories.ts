import type { Meta, StoryObj } from "@storybook/angular-vite";

import { CheckboxComponent } from "./checkbox.component";

const meta: Meta<CheckboxComponent> = {
	title: "Components/Primitives/Checkbox",
	component: CheckboxComponent,
	tags: ["autodocs"],
	argTypes: {
		checked: { control: "boolean", description: "Controlled checked state" },
		indeterminate: {
			control: "boolean",
			description: "Visual mixed state (some children selected)",
		},
		size: {
			control: "select",
			options: ["sm", "default", "lg"],
			description: "Box and label size",
		},
		variant: {
			control: "select",
			options: ["default", "described", "card"],
			description: "Presentation: inline label, described, or card",
		},
		label: { control: "text", description: "Visible label" },
		description: { control: "text", description: "Helper text" },
		error: { control: "text", description: "Error message" },
		name: { control: "text", description: "Form field name" },
		value: { control: "text", description: "Value submitted when checked" },
		required: { control: "boolean", description: "Native required" },
		disabled: { control: "boolean", description: "Native disabled" },
		onCheckedChange: {
			action: "checkedChange",
			description: "Called with the next checked state",
		},
	},
	args: {
		checked: false,
		indeterminate: false,
		size: "default",
		variant: "default",
		label: "Accept terms",
		description: "You can change this later.",
		error: "",
		name: "",
		value: "on",
		required: false,
		disabled: false,
	},
};

export default meta;
type Story = StoryObj<CheckboxComponent>;

export const Default: Story = {
	args: { label: "Accept terms" },
};

export const Checked: Story = {
	args: { label: "Accept terms", checked: true },
};

export const Indeterminate: Story = {
	args: { label: "Select all", indeterminate: true },
};

export const Described: Story = {
	args: {
		variant: "described",
		label: "Share profile with recruiters",
		description: "Recruiters can view your profile and contact you.",
	},
};

export const Card: Story = {
	args: {
		variant: "card",
		label: "Share profile with recruiters",
		description: "Recruiters can view your profile and contact you.",
	},
};

export const Invalid: Story = {
	args: {
		label: "Accept terms",
		error: "Required to continue",
	},
};

export const Disabled: Story = {
	args: { label: "Accept terms", disabled: true },
};
