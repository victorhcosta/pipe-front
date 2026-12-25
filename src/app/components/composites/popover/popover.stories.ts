import type { Meta, StoryObj } from "@storybook/angular-vite";

import { PopoverComponent } from "./popover.component";

const meta: Meta<PopoverComponent> = {
	title: "Components/Composites/Popover",
	component: PopoverComponent,
	tags: ["autodocs"],
	args: {
  "type": "content",
  "size": "default",
  "placement": "bottom",
  "align": "start",
  "offset": 8,
  "open": false,
  "showArrow": false,
  "title": "Details",
  "closeOnEscape": true,
  "closeOnOutside": true,
  "triggerLabel": "Open popover"
},
	argTypes: {
		type: { control: "select", options: ["content", "menu", "form"] },
		size: { control: "select", options: ["sm", "default", "lg"] },
		placement: { control: "select", options: ["top", "bottom", "left", "right"] },
		align: { control: "select", options: ["start", "center", "end"] },
		offset: { control: "number" },
		open: { control: "boolean" },
		showArrow: { control: "boolean" },
		title: { control: "text" },
		closeOnEscape: { control: "boolean" },
		closeOnOutside: { control: "boolean" },
		triggerLabel: { control: "text" },
		onOpenChange: { action: "onOpenChange" }
	},
};

export default meta;
type Story = StoryObj<PopoverComponent>;

export const Default: Story = {};

export const Open: Story = {
	args: {
		  "open": true
		},
};

export const Top: Story = {
	args: {
		  "open": true,
		  "placement": "top"
		},
};

export const Small: Story = {
	args: {
		  "open": true,
		  "size": "sm"
		},
};
