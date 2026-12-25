import type { Meta, StoryObj } from "@storybook/angular-vite";

import { LoadingComponent } from "./loading.component";

const meta: Meta<LoadingComponent> = {
	title: "Components/Composites/Loading",
	component: LoadingComponent,
	tags: ["autodocs"],
	args: {
  "type": "overlay",
  "size": "m",
  "label": "Carregando...",
  "showLabel": true,
  "progress": null,
  "blocking": true
},
	argTypes: {
		type: { control: "select", options: ["overlay", "inline", "spinner"] },
		size: { control: "select", options: ["sm", "m", "l", "xl"] },
		label: { control: "text" },
		showLabel: { control: "boolean" },
		progress: { control: "object" },
		blocking: { control: "boolean" }
	},
};

export default meta;
type Story = StoryObj<LoadingComponent>;

export const Default: Story = {};

export const Inline: Story = {
	args: {
		  "type": "inline",
		  "label": "Carregando metas..."
		},
};

export const Spinner: Story = {
	args: {
		  "type": "spinner"
		},
};

export const Determinate: Story = {
	args: {
		  "progress": 60
		},
};
