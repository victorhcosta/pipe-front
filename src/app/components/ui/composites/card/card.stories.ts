import type { Meta, StoryObj } from "@storybook/angular-vite";

import { CardComponent } from "./card.component";

const meta: Meta<CardComponent> = {
	title: "Components/Composites/Card",
	component: CardComponent,
	tags: ["autodocs"],
	args: {
  "type": "default",
  "size": "default",
  "title": "Profile card",
  "description": "Summary of your career",
  "interactive": false,
  "selected": false,
  "disabled": false
},
	argTypes: {
		type: { control: "select", options: ["default", "elevated", "outlined", "media", "interactive"] },
		size: { control: "select", options: ["sm", "default", "lg"] },
		title: { control: "text" },
		description: { control: "text" },
		interactive: { control: "boolean" },
		selected: { control: "boolean" },
		disabled: { control: "boolean" }
	},
};

export default meta;
type Story = StoryObj<CardComponent>;

export const Default: Story = {};

export const Elevated: Story = {
	args: {
		  "type": "elevated"
		},
};

export const Interactive: Story = {
	args: {
		  "type": "interactive"
		},
};

export const Selected: Story = {
	args: {
		  "type": "interactive",
		  "selected": true
		},
};
