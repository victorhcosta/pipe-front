import type { Meta, StoryObj } from "@storybook/angular-vite";

import { TimelineComponent } from "./timeline.component";

const meta: Meta<TimelineComponent> = {
	title: "Components/Composites/Timeline",
	component: TimelineComponent,
	tags: ["autodocs"],
	args: {
  "orientation": "vertical",
  "size": "default",
  "state": "upcoming",
  "ariaLabel": "Timeline",
  "items": [
    {
      "title": "Application sent",
      "state": "complete",
      "status": "Concluído",
      "timestamp": "12 out 2026"
    },
    {
      "title": "Interview",
      "state": "active",
      "status": "Em andamento",
      "description": "Prepare your examples"
    },
    {
      "title": "Offer",
      "state": "upcoming",
      "status": "Pendente"
    }
  ]
},
	argTypes: {
		orientation: { control: "select", options: ["vertical", "horizontal"] },
		size: { control: "select", options: ["default", "sm"] },
		state: { control: "select", options: ["complete", "active", "upcoming", "error"] },
		ariaLabel: { control: "text" },
		items: { control: "object" }
	},
};

export default meta;
type Story = StoryObj<TimelineComponent>;

export const Default: Story = {};

export const Horizontal: Story = {
	args: {
		  "orientation": "horizontal"
		},
};

export const Small: Story = {
	args: {
		  "size": "sm"
		},
};

export const Error: Story = {
	args: {
		  "items": [
		    {
		      "title": "Technical test",
		      "state": "error",
		      "status": "Erro"
		    }
		  ]
		},
};
