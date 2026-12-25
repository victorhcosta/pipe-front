import type { Meta, StoryObj } from "@storybook/angular-vite";

import { ResizableContainerComponent } from "./resizable-container.component";

const meta: Meta<ResizableContainerComponent> = {
	title: "Components/Composites/Resizable Container",
	component: ResizableContainerComponent,
	tags: ["autodocs"],
	args: {
  "direction": "horizontal",
  "size": "default",
  "defaultSize": 50,
  "minSize": 200,
  "maxSize": 480,
  "collapsible": true,
  "disabled": false
},
	argTypes: {
		direction: { control: "select", options: ["horizontal", "vertical"] },
		size: { control: "select", options: ["default", "sm"] },
		defaultSize: { control: "number" },
		minSize: { control: "number" },
		maxSize: { control: "number" },
		collapsible: { control: "boolean" },
		disabled: { control: "boolean" }
	},
};

export default meta;
type Story = StoryObj<ResizableContainerComponent>;

export const Default: Story = {};

export const Vertical: Story = {
	args: {
		  "direction": "vertical"
		},
};

export const Small: Story = {
	args: {
		  "size": "sm"
		},
};

export const Disabled: Story = {
	args: {
		  "disabled": true
		},
};
