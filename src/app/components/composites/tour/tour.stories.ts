import type { Meta, StoryObj } from "@storybook/angular-vite";

import { TourComponent } from "./tour.component";

const meta: Meta<TourComponent> = {
	title: "Components/Composites/Tour",
	component: TourComponent,
	tags: ["autodocs"],
	args: {
  "open": true,
  "steps": [
    {
      "target": "#nav",
      "title": "Welcome",
      "body": "Start here."
    },
    {
      "target": "#goals",
      "title": "Goals",
      "body": "Track your goals."
    }
  ],
  "currentStep": 0,
  "placement": "top",
  "size": "default",
  "ctaLabel": "Next",
  "showProgress": true
},
	argTypes: {
		open: { control: "boolean" },
		steps: { control: "object" },
		currentStep: { control: "number" },
		placement: { control: "select", options: ["top", "bottom", "left", "right"] },
		size: { control: "select", options: ["default", "sm"] },
		ctaLabel: { control: "text" },
		showProgress: { control: "boolean" },
		onFinish: { action: "onFinish" },
		onSkip: { action: "onSkip" },
		onStepChange: { action: "onStepChange" }
	},
};

export default meta;
type Story = StoryObj<TourComponent>;

export const Default: Story = {};

export const LastStep: Story = {
	args: {
		  "currentStep": 1
		},
};

export const Small: Story = {
	args: {
		  "size": "sm"
		},
};

export const Bottom: Story = {
	args: {
		  "placement": "bottom"
		},
};
