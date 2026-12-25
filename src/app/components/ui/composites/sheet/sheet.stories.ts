import type { Meta, StoryObj } from "@storybook/angular-vite";

import { SheetComponent } from "./sheet.component";

const meta: Meta<SheetComponent> = {
	title: "Components/Composites/Sheet",
	component: SheetComponent,
	tags: ["autodocs"],
	args: {
  "side": "right",
  "size": "md",
  "open": false,
  "title": "Filters",
  "dismissible": true,
  "backdrop": true
},
	argTypes: {
		side: { control: "select", options: ["right", "left", "bottom"] },
		size: { control: "select", options: ["sm", "md", "lg"] },
		open: { control: "boolean" },
		title: { control: "text" },
		dismissible: { control: "boolean" },
		backdrop: { control: "boolean" },
		onOpenChange: { action: "onOpenChange" }
	},
};

export default meta;
type Story = StoryObj<SheetComponent>;

export const Default: Story = {};

export const Open: Story = {
	args: {
		  "open": true
		},
};

export const Left: Story = {
	args: {
		  "open": true,
		  "side": "left"
		},
};

export const Bottom: Story = {
	args: {
		  "open": true,
		  "side": "bottom"
		},
};
