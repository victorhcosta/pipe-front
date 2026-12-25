import type { Meta, StoryObj } from "@storybook/angular-vite";

import { TableComponent } from "./table.component";

const meta: Meta<TableComponent> = {
	title: "Components/Composites/Table",
	component: TableComponent,
	tags: ["autodocs"],
	args: {
  "layout": "stacked",
  "density": "comfortable",
  "selection": "none",
  "columns": [
    {
      "key": "company",
      "label": "Company"
    },
    {
      "key": "role",
      "label": "Role"
    }
  ],
  "rows": [
    {
      "company": "Northwind",
      "role": "Engineer"
    },
    {
      "company": "Acme",
      "role": "Designer"
    }
  ],
  "caption": "Applications",
  "sortable": true,
  "stickyHeader": false,
  "loading": false,
  "emptyState": "No results"
},
	argTypes: {
		layout: { control: "select", options: ["stacked", "scroll"] },
		density: { control: "select", options: ["comfortable", "compact"] },
		selection: { control: "select", options: ["none", "single", "multi"] },
		columns: { control: "object" },
		rows: { control: "object" },
		caption: { control: "text" },
		sortable: { control: "boolean" },
		stickyHeader: { control: "boolean" },
		loading: { control: "boolean" },
		emptyState: { control: "text" },
		onSortChange: { action: "onSortChange" }
	},
};

export default meta;
type Story = StoryObj<TableComponent>;

export const Default: Story = {};

export const Compact: Story = {
	args: {
		  "density": "compact"
		},
};

export const Loading: Story = {
	args: {
		  "loading": true
		},
};

export const Empty: Story = {
	args: {
		  "rows": []
		},
};
