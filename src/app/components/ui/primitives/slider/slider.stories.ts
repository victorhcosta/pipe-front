import type { Meta, StoryObj } from "@storybook/angular-vite";

import { SliderComponent } from "./slider.component";

const meta: Meta<SliderComponent> = {
	title: "Components/Primitives/Slider",
	component: SliderComponent,
	tags: ["autodocs"],
	args: {
  "type": "single",
  "size": "default",
  "min": 0,
  "max": 100,
  "step": 1,
  "value": 40,
  "label": "Effort",
  "showValue": true,
  "showScale": false,
  "disabled": false,
  "required": false,
  "name": "",
  "error": ""
},
	argTypes: {
		type: { control: "select", options: ["single", "range"] },
		size: { control: "select", options: ["sm", "default", "lg"] },
		min: { control: "number" },
		max: { control: "number" },
		step: { control: "number" },
		value: { control: "number" },
		label: { control: "text" },
		showValue: { control: "boolean" },
		showScale: { control: "boolean" },
		disabled: { control: "boolean" },
		required: { control: "boolean" },
		name: { control: "text" },
		error: { control: "text" },
		onValueChange: { action: "onValueChange" },
		onChange: { action: "onChange" }
	},
};

export default meta;
type Story = StoryObj<SliderComponent>;

export const Default: Story = {};

export const Range: Story = {
	args: {
		  "type": "range",
		  "value": [
		    20,
		    80
		  ],
		  "showScale": true
		},
};

export const WithError: Story = {
	args: {
		  "error": "Value must be within range"
		},
};
