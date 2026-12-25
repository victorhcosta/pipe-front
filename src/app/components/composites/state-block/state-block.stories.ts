import type { Meta, StoryObj } from "@storybook/angular-vite";

import { StateBlockComponent } from "./state-block.component";

const meta: Meta<StateBlockComponent> = {
	title: "Components/Composites/State Block",
	component: StateBlockComponent,
	tags: ["autodocs"],
	args: {
  "tone": "empty",
  "title": "",
  "description": "",
  "icon": "",
  "actionLabel": "Create your first goal"
},
	argTypes: {
		tone: { control: "select", options: ["loading", "empty", "error"] },
		title: { control: "text" },
		description: { control: "text" },
		icon: { control: "text" },
		actionLabel: { control: "text" },
		onAction: { action: "onAction" }
	},
};

export default meta;
type Story = StoryObj<StateBlockComponent>;

export const Default: Story = {};

export const Loading: Story = {
	args: {
		  "tone": "loading",
		  "actionLabel": ""
		},
};

export const Error: Story = {
	args: {
		  "tone": "error",
		  "actionLabel": "Retry"
		},
};
