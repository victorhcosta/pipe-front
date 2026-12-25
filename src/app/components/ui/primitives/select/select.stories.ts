import type { Meta, StoryObj } from "@storybook/angular-vite";

import { SelectComponent } from "./select.component";

const meta: Meta<SelectComponent> = {
	title: "Components/Primitives/Select",
	component: SelectComponent,
	tags: ["autodocs"],
	args: {
  "size": "default",
  "appearance": "full-border",
  "multiple": false,
  "searchable": false,
  "options": [
    {
      "value": "a",
      "label": "Option A"
    },
    {
      "value": "b",
      "label": "Option B"
    }
  ],
  "value": null,
  "placeholder": "Select an option",
  "label": "Choose",
  "description": "",
  "error": "",
  "required": false,
  "disabled": false,
  "loading": false
},
	argTypes: {
		size: { control: "select", options: ["sm", "default", "lg", "full"] },
		appearance: { control: "select", options: ["full-border", "underline"] },
		multiple: { control: "boolean" },
		searchable: { control: "boolean" },
		options: { control: "object" },
		value: { control: "object" },
		placeholder: { control: "text" },
		label: { control: "text" },
		description: { control: "text" },
		error: { control: "text" },
		required: { control: "boolean" },
		disabled: { control: "boolean" },
		loading: { control: "boolean" },
		onChange: { action: "onChange" },
		onOpenChange: { action: "onOpenChange" }
	},
};

export default meta;
type Story = StoryObj<SelectComponent>;

export const Default: Story = {};

export const Multiple: Story = {
	args: {
		  "multiple": true,
		  "value": [
		    "a"
		  ]
		},
};

export const WithError: Story = {
	args: {
		  "error": "Choose an option",
		  "label": "Required field"
		},
};
