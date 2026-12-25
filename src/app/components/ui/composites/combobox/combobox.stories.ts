import type { Meta, StoryObj } from "@storybook/angular-vite";

import { ComboboxComponent } from "./combobox.component";

const meta: Meta<ComboboxComponent> = {
	title: "Components/Composites/Combobox",
	component: ComboboxComponent,
	tags: ["autodocs"],
	args: {
  "value": null,
  "options": [
    {
      "key": "eng",
      "label": "Engineering"
    },
    {
      "key": "design",
      "label": "Design"
    }
  ],
  "placeholder": "Search or select",
  "size": "md",
  "clearable": true,
  "loading": false,
  "emptyText": "No matches",
  "disabled": false
},
	argTypes: {
		value: { control: "object" },
		options: { control: "object" },
		placeholder: { control: "text" },
		size: { control: "select", options: ["md", "sm"] },
		clearable: { control: "boolean" },
		loading: { control: "boolean" },
		emptyText: { control: "text" },
		disabled: { control: "boolean" },
		onChange: { action: "onChange" },
		onOpenChange: { action: "onOpenChange" }
	},
};

export default meta;
type Story = StoryObj<ComboboxComponent>;

export const Default: Story = {};

export const Loading: Story = {
	args: {
		  "loading": true
		},
};

export const Disabled: Story = {
	args: {
		  "disabled": true
		},
};
