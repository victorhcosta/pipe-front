import type { Meta, StoryObj } from "@storybook/angular-vite";

import { StepsComponent } from "./steps.component";

const meta: Meta<StepsComponent> = {
	title: "Components/Composites/Steps",
	component: StepsComponent,
	tags: ["autodocs"],
	args: {
  "orientation": "horizontal",
  "type": "numbered",
  "state": "upcoming",
  "interactive": false,
  "ariaLabel": "Progress",
  "steps": [
    {
      "id": "1",
      "label": "Profile",
      "state": "complete"
    },
    {
      "id": "2",
      "label": "Target role",
      "state": "current"
    },
    {
      "id": "3",
      "label": "Review",
      "state": "upcoming"
    },
    {
      "id": "4",
      "label": "Publish",
      "state": "upcoming"
    }
  ]
},
	argTypes: {
		orientation: { control: "select", options: ["horizontal", "vertical"] },
		type: { control: "select", options: ["numbered", "icon"] },
		state: { control: "select", options: ["complete", "current", "upcoming", "error"] },
		interactive: { control: "boolean" },
		ariaLabel: { control: "text" },
		steps: { control: "object" },
		onStepClick: { action: "onStepClick" }
	},
};

export default meta;
type Story = StoryObj<StepsComponent>;

export const Default: Story = {};

export const Vertical: Story = {
	args: {
		  "orientation": "vertical"
		},
};

export const WithError: Story = {
	args: {
		  "steps": [
		    {
		      "id": "1",
		      "label": "Profile",
		      "state": "complete"
		    },
		    {
		      "id": "2",
		      "label": "Target role",
		      "state": "error"
		    }
		  ]
		},
};

export const Icons: Story = {
	args: {
		  "type": "icon",
		  "steps": [
		    {
		      "id": "1",
		      "label": "Profile",
		      "icon": "◉",
		      "state": "complete"
		    },
		    {
		      "id": "2",
		      "label": "Role",
		      "icon": "◎",
		      "state": "current"
		    }
		  ]
		},
};
