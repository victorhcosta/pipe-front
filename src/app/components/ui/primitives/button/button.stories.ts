import type { Meta, StoryObj } from "@storybook/angular-vite";

import { ButtonComponent } from "./button.component";

const meta: Meta<ButtonComponent> = {
	title: "Components/Primitives/Button",
	component: ButtonComponent,
	tags: ["autodocs"],
	argTypes: {
		variant: {
			control: "select",
			options: ["default", "outline", "ghost", "link"],
			description: "Visual type of the button",
		},
		color: {
			control: "select",
			options: ["primary", "accent", "success", "warning", "info", "danger"],
			description: "Color family of the button",
		},
		size: {
			control: "select",
			options: ["xs", "sm", "default", "lg", "full"],
			description: "Size of the button",
		},
		type: {
			control: "select",
			options: ["button", "submit", "reset"],
			description: "Native button type",
		},
		disabled: { control: "boolean", description: "Disables the button" },
		loading: { control: "boolean", description: "Shows a loading state" },
		leadingIcon: {
			control: "boolean",
			description: "Shows a leading icon slot",
		},
		trailingIcon: {
			control: "boolean",
			description: "Shows a trailing icon slot",
		},
		label: { control: "text", description: "Button label text" },
		onClick: { action: "clicked", description: "Click handler" },
	},
	args: {
		variant: "default",
		color: "primary",
		size: "default",
		type: "button",
		disabled: false,
		loading: false,
		leadingIcon: false,
		trailingIcon: false,
		label: "Button",
		element: "button",
		href: "",
	},
};

export default meta;
type Story = StoryObj<ButtonComponent>;

export const Default: Story = {
	args: { variant: "default", color: "primary", label: "Save profile" },
};

export const Accent: Story = {
	args: { variant: "default", color: "accent", label: "Preview as recruiter" },
};

export const Outline: Story = {
	args: { variant: "outline", color: "accent", label: "Preview as recruiter" },
};

export const Ghost: Story = {
	args: { variant: "ghost", color: "primary", label: "Skip for now" },
};

export const Link: Story = {
	args: { variant: "link", color: "primary", label: "Learn more" },
};

export const Success: Story = {
	args: { variant: "default", color: "success", label: "Confirm" },
};

export const Danger: Story = {
	args: { variant: "default", color: "danger", label: "Delete" },
};

export const Loading: Story = {
	args: { loading: true, label: "Saving…" },
};

export const Disabled: Story = {
	args: { disabled: true, label: "Disabled" },
};

export const Small: Story = {
	args: { size: "sm", label: "Small" },
};

export const Large: Story = {
	args: { size: "lg", label: "Large" },
};

export const FullWidth: Story = {
	args: { size: "full", label: "Full width" },
};
