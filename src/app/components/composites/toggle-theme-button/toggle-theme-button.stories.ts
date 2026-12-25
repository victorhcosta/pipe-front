import type { Meta, StoryObj } from "@storybook/angular-vite";

import { ToggleThemeButtonComponent } from "./toggle-theme-button.component";

const meta: Meta<ToggleThemeButtonComponent> = {
	title: "Components/Composites/Toggle Theme Button",
	component: ToggleThemeButtonComponent,
	tags: ["autodocs"],
	args: {
  "type": "icon-only",
  "theme": "system",
  "size": "default",
  "accessibleName": "Switch to dark",
  "groupLabel": "Theme",
  "disabled": false,
  "icon": "moon"
},
	argTypes: {
		type: { control: "select", options: ["icon-only", "icon + label", "segmented"] },
		theme: { control: "select", options: ["light", "system", "dark"] },
		size: { control: "select", options: ["sm", "default"] },
		accessibleName: { control: "text" },
		groupLabel: { control: "text" },
		disabled: { control: "boolean" },
		icon: { control: "text" },
		onThemeChange: { action: "onThemeChange" }
	},
};

export default meta;
type Story = StoryObj<ToggleThemeButtonComponent>;

export const Default: Story = {};

export const IconLabel: Story = {
	args: {
		  "type": "icon + label"
		},
};

export const Segmented: Story = {
	args: {
		  "type": "segmented"
		},
};

export const Disabled: Story = {
	args: {
		  "disabled": true
		},
};
