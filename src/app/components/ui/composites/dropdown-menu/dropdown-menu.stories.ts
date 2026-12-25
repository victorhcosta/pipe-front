import type { Meta, StoryObj } from "@storybook/angular-vite";

import { DropdownMenuComponent } from "./dropdown-menu.component";

const meta: Meta<DropdownMenuComponent> = {
	title: "Components/Composites/Dropdown Menu",
	component: DropdownMenuComponent,
	tags: ["autodocs"],
	args: {
  "triggerLabel": "Actions",
  "trigger": "button",
  "items": [
    {
      "label": "Edit"
    },
    {
      "label": "Duplicate",
      "shortcut": "⌘E"
    },
    {
      "label": "Delete",
      "destructive": true
    }
  ],
  "placement": "bottom-start",
  "open": false,
  "closeOnSelect": true,
  "label": "",
  "disabled": false
},
	argTypes: {
		triggerLabel: { control: "text" },
		trigger: { control: "select", options: ["button", "ghost", "icon"] },
		items: { control: "object" },
		placement: { control: "select", options: ["bottom-start", "bottom-end", "top-start", "top-end"] },
		open: { control: "boolean" },
		closeOnSelect: { control: "boolean" },
		label: { control: "text" },
		disabled: { control: "boolean" },
		onSelect: { action: "onSelect" },
		onOpenChange: { action: "onOpenChange" }
	},
};

export default meta;
type Story = StoryObj<DropdownMenuComponent>;

export const Default: Story = {};

export const Ghost: Story = {
	args: {
		  "trigger": "ghost"
		},
};

export const TopEnd: Story = {
	args: {
		  "placement": "top-end"
		},
};
