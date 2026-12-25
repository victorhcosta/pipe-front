import type { Meta, StoryObj } from "@storybook/angular-vite";

import { TextareaComponent } from "./textarea.component";

const meta: Meta<TextareaComponent> = {
	title: "Components/Primitives/Textarea",
	component: TextareaComponent,
	tags: ["autodocs"],
	args: {
  "rows": 3,
  "resize": "vertical",
  "autoResize": false,
  "size": "default",
  "value": "",
  "defaultValue": "",
  "placeholder": "Write your reflection...",
  "label": "Reflection",
  "description": "Visible help text",
  "error": "",
  "name": "reflection",
  "disabled": false,
  "readonly": false,
  "required": false,
  "loading": false
},
	argTypes: {
		rows: { control: "number" },
		resize: { control: "select", options: ["none", "vertical", "horizontal", "both"] },
		autoResize: { control: "boolean" },
		size: { control: "select", options: ["sm", "default", "lg", "full"] },
		value: { control: "text" },
		defaultValue: { control: "text" },
		placeholder: { control: "text" },
		label: { control: "text" },
		description: { control: "text" },
		error: { control: "text" },
		name: { control: "text" },
		disabled: { control: "boolean" },
		readonly: { control: "boolean" },
		required: { control: "boolean" },
		loading: { control: "boolean" },
		onChange: { action: "onChange" }
	},
};

export default meta;
type Story = StoryObj<TextareaComponent>;

export const Default: Story = {};

export const Filled: Story = {
	args: {
		  "value": "Career reflection content"
		},
};

export const WithError: Story = {
	args: {
		  "error": "Reflection is too short"
		},
};

export const Small: Story = {
	args: {
		  "size": "sm"
		},
};
