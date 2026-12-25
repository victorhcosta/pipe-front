import type { Meta, StoryObj } from "@storybook/angular-vite";

import { ToolbarComponent } from "./toolbar.component";

const meta: Meta<ToolbarComponent> = {
	title: "Components/Composites/Toolbar",
	component: ToolbarComponent,
	tags: ["autodocs"],
	args: {
  "title": "Applications",
  "search": true,
  "searchPlaceholder": "Search applications",
  "filters": [
    {
      "label": "All",
      "value": "all"
    },
    {
      "label": "Interview",
      "value": "interview"
    }
  ],
  "count": "12 results",
  "sticky": false,
  "density": "md"
},
	argTypes: {
		title: { control: "text" },
		search: { control: "boolean" },
		searchPlaceholder: { control: "text" },
		filters: { control: "object" },
		count: { control: "text" },
		sticky: { control: "boolean" },
		density: { control: "select", options: ["md", "sm"] },
		onSearchChange: { action: "onSearchChange" },
		onFilterChange: { action: "onFilterChange" }
	},
};

export default meta;
type Story = StoryObj<ToolbarComponent>;

export const Default: Story = {};

export const Small: Story = {
	args: {
		  "density": "sm"
		},
};

export const Sticky: Story = {
	args: {
		  "sticky": true
		},
};

export const WithoutSearch: Story = {
	args: {
		  "search": false
		},
};
