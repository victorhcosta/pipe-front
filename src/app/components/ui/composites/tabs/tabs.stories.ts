import type { Meta, StoryObj } from "@storybook/angular-vite";

import { TabsComponent } from "./tabs.component";

const meta: Meta<TabsComponent> = {
	title: "Components/Composites/Tabs",
	component: TabsComponent,
	tags: ["autodocs"],
	args: {
  "type": "underline",
  "size": "md",
  "orientation": "horizontal",
  "activation": "auto",
  "tabs": [
    {
      "id": "profile",
      "label": "Profile",
      "panel": "Profile content"
    },
    {
      "id": "goals",
      "label": "Goals",
      "badge": 3,
      "panel": "Goals content"
    }
  ],
  "defaultIndex": 0,
  "className": ""
},
	argTypes: {
		type: { control: "select", options: ["underline", "enclosed", "pills"] },
		size: { control: "select", options: ["sm", "md"] },
		orientation: { control: "select", options: ["horizontal", "vertical"] },
		activation: { control: "select", options: ["auto", "manual"] },
		tabs: { control: "object" },
		defaultIndex: { control: "number" },
		className: { control: "text" },
		onChange: { action: "onChange" }
	},
};

export default meta;
type Story = StoryObj<TabsComponent>;

export const Default: Story = {};

export const Pills: Story = {
	args: {
		  "type": "pills"
		},
};

export const Enclosed: Story = {
	args: {
		  "type": "enclosed"
		},
};

export const Vertical: Story = {
	args: {
		  "orientation": "vertical"
		},
};
