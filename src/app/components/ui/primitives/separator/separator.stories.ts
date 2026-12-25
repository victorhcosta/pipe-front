import type { Meta, StoryObj } from "@storybook/angular-vite";

import { SeparatorComponent } from "./separator.component";

const meta: Meta<SeparatorComponent> = {
	title: "Components/Primitives/Separator",
	component: SeparatorComponent,
	tags: ["autodocs"],
	args: {
  "orientation": "horizontal",
  "appearance": "default",
  "type": "line",
  "label": "OR CONTINUE WITH",
  "size": "default",
  "decorative": true
},
	argTypes: {
		orientation: { control: "select", options: ["horizontal", "vertical"] },
		appearance: { control: "select", options: ["subtle", "default", "strong"] },
		type: { control: "select", options: ["line", "labeled"] },
		label: { control: "text" },
		size: { control: "select", options: ["sm", "default", "lg"] },
		decorative: { control: "boolean" }
	},
};

export default meta;
type Story = StoryObj<SeparatorComponent>;

export const Default: Story = {};

export const Labeled: Story = {
	args: {
		  "type": "labeled"
		},
};

export const Strong: Story = {
	args: {
		  "appearance": "strong"
		},
};

export const Vertical: Story = {
	args: {
		  "orientation": "vertical"
		},
};
