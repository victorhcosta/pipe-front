import type { Meta, StoryObj } from "@storybook/angular-vite";

import { TooltipComponent } from "./tooltip.component";

const meta: Meta<TooltipComponent> = {
	title: "Components/Composites/Tooltip",
	component: TooltipComponent,
	tags: ["autodocs"],
	args: {
  "content": "Copy to clipboard",
  "placement": "top",
  "maxWidth": "auto",
  "offset": 8,
  "delay": 200,
  "openOn": "hover",
  "disabled": false,
  "role": "tooltip",
  "label": ""
},
	argTypes: {
		content: { control: "text" },
		placement: { control: "select", options: ["top", "bottom", "left", "right"] },
		maxWidth: { control: "text" },
		offset: { control: "number" },
		delay: { control: "number" },
		openOn: { control: "select", options: ["hover", "focus"] },
		disabled: { control: "boolean" },
		role: { control: "select", options: ["tooltip"] },
		label: { control: "text" }
	},
};

export default meta;
type Story = StoryObj<TooltipComponent>;

export const Default: Story = {};

export const Bottom: Story = {
	args: {
		  "placement": "bottom"
		},
};

export const Disabled: Story = {
	args: {
		  "disabled": true
		},
};
