import type { Meta, StoryObj } from "@storybook/angular-vite";

import { ProgressComponent } from "./progress.component";

const meta: Meta<ProgressComponent> = {
	title: "Components/Primitives/Progress",
	component: ProgressComponent,
	tags: ["autodocs"],
	args: {
  "type": "linear",
  "size": "default",
  "value": 60,
  "max": 100,
  "indeterminate": false,
  "status": "in-progress",
  "label": "Profile completion",
  "showLabel": true,
  "showValue": true,
  "ariaLabel": ""
},
	argTypes: {
		type: { control: "select", options: ["linear", "circular"] },
		size: { control: "select", options: ["sm", "default", "lg"] },
		value: { control: "number" },
		max: { control: "number" },
		indeterminate: { control: "boolean" },
		status: { control: "select", options: ["in-progress", "success", "warning", "danger"] },
		label: { control: "text" },
		showLabel: { control: "boolean" },
		showValue: { control: "boolean" },
		ariaLabel: { control: "text" }
	},
};

export default meta;
type Story = StoryObj<ProgressComponent>;

export const Default: Story = {};

export const Circular: Story = {
	args: {
		  "type": "circular",
		  "label": "Score"
		},
};

export const Success: Story = {
	args: {
		  "status": "success",
		  "value": 100
		},
};

export const Indeterminate: Story = {
	args: {
		  "indeterminate": true
		},
};
