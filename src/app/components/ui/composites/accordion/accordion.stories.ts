import type { Meta, StoryObj } from "@storybook/angular-vite";

import { AccordionComponent } from "./accordion.component";

const meta: Meta<AccordionComponent> = {
	title: "Components/Composites/Accordion",
	component: AccordionComponent,
	tags: ["autodocs"],
	args: {
  "items": [
    {
      "id": "q1",
      "title": "How it works",
      "content": "First answer"
    },
    {
      "id": "q2",
      "title": "Next steps",
      "content": "Second answer"
    }
  ],
  "type": "single-open",
  "size": "default",
  "defaultOpen": [
    "q1"
  ],
  "open": [],
  "collapsible": true,
  "disabled": false
},
	argTypes: {
		items: { control: "object" },
		type: { control: "select", options: ["single-open", "multiple-open"] },
		size: { control: "select", options: ["default", "compact"] },
		defaultOpen: { control: "object" },
		open: { control: "object" },
		collapsible: { control: "boolean" },
		disabled: { control: "boolean" },
		onChange: { action: "onChange" }
	},
};

export default meta;
type Story = StoryObj<AccordionComponent>;

export const Default: Story = {};

export const Multiple: Story = {
	args: {
		  "type": "multiple-open",
		  "defaultOpen": [
		    "q1",
		    "q2"
		  ]
		},
};

export const Compact: Story = {
	args: {
		  "size": "compact"
		},
};

export const Disabled: Story = {
	args: {
		  "disabled": true
		},
};
