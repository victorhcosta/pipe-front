import type { Meta, StoryObj } from "@storybook/angular-vite";

import { ToggleComponent } from "./toggle.component";

const meta: Meta<ToggleComponent> = {
	title: "Components/Primitives/Toggle",
	component: ToggleComponent,
	tags: ["autodocs"],
	args: {
  "type": "default",
  "appearance": "outline",
  "size": "default",
  "pressed": false,
  "label": "Saved",
  "value": "saved",
  "disabled": false,
  "icon": ""
},
	argTypes: {
		type: { control: "select", options: ["default", "icon"] },
		appearance: { control: "select", options: ["outline", "solid", "ghost"] },
		size: { control: "select", options: ["sm", "default", "lg"] },
		pressed: { control: "boolean" },
		label: { control: "text" },
		value: { control: "text" },
		disabled: { control: "boolean" },
		icon: { control: "text" },
		onPressedChange: { action: "onPressedChange" }
	},
};

export default meta;
type Story = StoryObj<ToggleComponent>;

export const Default: Story = {};

export const On: Story = {
	args: {
		  "pressed": true
		},
};

export const Solid: Story = {
	args: {
		  "appearance": "solid",
		  "pressed": true
		},
};

export const Icon: Story = {
	args: {
		  "type": "icon",
		  "label": "Favorite",
		  "icon": "heart"
		},
};
