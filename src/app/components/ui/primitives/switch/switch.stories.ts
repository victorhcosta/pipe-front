import type { Meta, StoryObj } from "@storybook/angular-vite";

import { SwitchComponent } from "./switch.component";

const meta: Meta<SwitchComponent> = {
	title: "Components/Primitives/Switch",
	component: SwitchComponent,
	tags: ["autodocs"],
	args: {
  "checked": false,
  "defaultChecked": false,
  "size": "default",
  "variant": "default",
  "label": "Enable notifications",
  "description": "",
  "error": "",
  "name": "notifications",
  "value": "on",
  "required": false,
  "disabled": false
},
	argTypes: {
		checked: { control: "boolean" },
		defaultChecked: { control: "boolean" },
		size: { control: "select", options: ["sm", "default", "lg"] },
		variant: { control: "select", options: ["default", "described", "card"] },
		label: { control: "text" },
		description: { control: "text" },
		error: { control: "text" },
		name: { control: "text" },
		value: { control: "text" },
		required: { control: "boolean" },
		disabled: { control: "boolean" },
		onCheckedChange: { action: "onCheckedChange" }
	},
};

export default meta;
type Story = StoryObj<SwitchComponent>;

export const Default: Story = {};

export const On: Story = {
	args: {
		  "checked": true
		},
};

export const Described: Story = {
	args: {
		  "variant": "described",
		  "description": "Receive updates by email"
		},
};

export const Card: Story = {
	args: {
		  "variant": "card",
		  "description": "App settings"
		},
};
