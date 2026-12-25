import type { Meta, StoryObj } from "@storybook/angular-vite";

import { RadioComponent } from "./radio.component";

const meta: Meta<RadioComponent> = {
	title: "Components/Primitives/Radio",
	component: RadioComponent,
	tags: ["autodocs"],
	args: {
  "value": "option-a",
  "checked": false,
  "name": "group",
  "size": "default",
  "variant": "default",
  "orientation": "vertical",
  "label": "Option A",
  "description": "",
  "error": "",
  "required": false,
  "disabled": false
},
	argTypes: {
		value: { control: "text" },
		checked: { control: "boolean" },
		name: { control: "text" },
		size: { control: "select", options: ["sm", "default", "lg"] },
		variant: { control: "select", options: ["default", "described", "card"] },
		orientation: { control: "select", options: ["vertical", "horizontal"] },
		label: { control: "text" },
		description: { control: "text" },
		error: { control: "text" },
		required: { control: "boolean" },
		disabled: { control: "boolean" },
		onValueChange: { action: "onValueChange" }
	},
};

export default meta;
type Story = StoryObj<RadioComponent>;

export const Default: Story = {};

export const Checked: Story = {
	args: {
		  "checked": true
		},
};

export const Described: Story = {
	args: {
		  "variant": "described",
		  "description": "Helper text"
		},
};

export const Card: Story = {
	args: {
		  "variant": "card",
		  "description": "Card description"
		},
};
