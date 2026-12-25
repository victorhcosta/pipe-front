import type { Meta, StoryObj } from "@storybook/angular-vite";

import { KbdComponent } from "./kbd.component";

const meta: Meta<KbdComponent> = {
	title: "Components/Primitives/Kbd",
	component: KbdComponent,
	tags: ["autodocs"],
	argTypes: {
		type: {
			control: "select",
			options: ["key", "combo"],
			description: "A single key, or a shortcut sequence",
		},
		appearance: {
			control: "select",
			options: ["caps", "flat", "outline"],
			description: "Raised keycap, quiet flat, or border only",
		},
		size: {
			control: "select",
			options: ["sm", "default", "lg"],
			description: "Padding, label, and icon scale",
		},
		children: {
			control: "text",
			description: "Key text such as K, Ctrl, Enter, or Esc",
		},
		icon: {
			control: "text",
			description: "Icon for modifier keys such as Command",
		},
		separator: {
			control: "text",
			description: "Text between keys in a combo",
		},
		pressed: {
			control: "boolean",
			description: "Reflects a key that is currently held",
		},
		disabled: {
			control: "boolean",
			description: "Marks a shortcut that is unavailable",
		},
		element: {
			control: "select",
			options: ["kbd", "span"],
			description: "Semantic element; use span only inside an existing kbd",
		},
	},
	args: {
		type: "key",
		appearance: "caps",
		size: "default",
		children: "K",
		icon: "",
		separator: "+",
		pressed: false,
		disabled: false,
		element: "kbd",
	},
};

export default meta;
type Story = StoryObj<KbdComponent>;

export const Default: Story = {};

export const Combo: Story = {
	args: {
		type: "combo",
		children: "Cmd + Shift + P",
	},
};

export const Flat: Story = {
	args: {
		appearance: "flat",
		children: "Esc",
	},
};

export const Icon: Story = {
	args: {
		icon: "command",
		children: "",
	},
};

export const Disabled: Story = {
	args: {
		disabled: true,
		children: "Enter",
	},
};
