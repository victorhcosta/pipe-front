import type { Meta, StoryObj } from "@storybook/angular-vite";

import { FormComponent } from "./form.component";

const meta: Meta<FormComponent> = {
	title: "Components/Composites/Form",
	component: FormComponent,
	tags: ["autodocs"],
	args: {
  "method": "post",
  "noValidate": false,
  "layout": "single",
  "composition": "fields",
  "title": "Edit career profile",
  "description": "Update your details",
  "submitLabel": "Save",
  "submitLoadingLabel": "Saving…",
  "cancelLabel": "Cancel",
  "disabled": false,
  "loading": false,
  "error": ""
},
	argTypes: {
		method: { control: "select", options: ["get", "post"] },
		noValidate: { control: "boolean" },
		layout: { control: "select", options: ["single", "two", "inline"] },
		composition: { control: "select", options: ["fields", "fieldsets", "error-summary", "sticky-actions"] },
		title: { control: "text" },
		description: { control: "text" },
		submitLabel: { control: "text" },
		submitLoadingLabel: { control: "text" },
		cancelLabel: { control: "text" },
		disabled: { control: "boolean" },
		loading: { control: "boolean" },
		error: { control: "text" },
		onSubmit: { action: "onSubmit" },
		onCancel: { action: "onCancel" }
	},
};

export default meta;
type Story = StoryObj<FormComponent>;

export const Default: Story = {};

export const TwoColumn: Story = {
	args: {
		  "layout": "two"
		},
};

export const Error: Story = {
	args: {
		  "error": "Fix the highlighted fields",
		  "composition": "error-summary"
		},
};

export const Loading: Story = {
	args: {
		  "loading": true
		},
};
