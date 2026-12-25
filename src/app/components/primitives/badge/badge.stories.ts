import type { Meta, StoryObj } from "@storybook/angular-vite";

import { BadgeComponent } from "./badge.component";

const meta: Meta<BadgeComponent> = {
	title: "Components/Primitives/Badge",
	component: BadgeComponent,
	tags: ["autodocs"],
	argTypes: {
		type: {
			control: "select",
			options: [
				"default",
				"secondary",
				"success",
				"warning",
				"danger",
				"info",
				"accent",
			],
			description: "Semantic color family",
		},
		appearance: {
			control: "select",
			options: ["soft", "solid", "outline"],
			description: "Soft, solid, or outline treatment",
		},
		size: {
			control: "select",
			options: ["sm", "default", "lg"],
			description: "Pill height, padding, and label size",
		},
		dot: { control: "boolean", description: "Status dot before the label" },
		icon: { control: "text", description: "Leading icon" },
		dismissible: {
			control: "boolean",
			description: "Shows a remove control and makes the badge interactive",
		},
		children: { control: "text", description: "Visible badge text" },
		element: {
			control: "select",
			options: ["span", "a", "button"],
			description: "Inline element used for the badge",
		},
		href: { control: "text", description: "Destination when as is a" },
		disabled: { control: "boolean", description: "Mutes and disables the badge" },
		onDismiss: {
			action: "dismissed",
			description: "Called when the dismiss control is activated",
		},
	},
	args: {
		type: "default",
		appearance: "soft",
		size: "default",
		dot: false,
		icon: "",
		dismissible: false,
		children: "Ativa",
		element: "span",
		href: "",
		disabled: false,
	},
};

export default meta;
type Story = StoryObj<BadgeComponent>;

export const Default: Story = {};

export const AccentSolid: Story = {
	args: {
		type: "accent",
		appearance: "solid",
		children: "Novo",
	},
};

export const SuccessWithDot: Story = {
	args: {
		type: "success",
		dot: true,
		children: "Aprovada",
	},
};

export const OutlineInfo: Story = {
	args: {
		type: "info",
		appearance: "outline",
		icon: "check",
		children: "Em análise",
	},
};

export const Dismissible: Story = {
	args: {
		children: "Product Design",
		dismissible: true,
		type: "secondary",
	},
};
