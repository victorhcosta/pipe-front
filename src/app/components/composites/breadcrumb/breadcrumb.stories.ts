import type { Meta, StoryObj } from "@storybook/angular-vite";

import { BreadcrumbComponent } from "./breadcrumb.component";

const meta: Meta<BreadcrumbComponent> = {
	title: "Components/Composites/Breadcrumb",
	component: BreadcrumbComponent,
	tags: ["autodocs"],
	args: {
  "items": [
    {
      "label": "Home",
      "href": "/"
    },
    {
      "label": "Jobs",
      "href": "/jobs"
    },
    {
      "label": "Saved searches",
      "href": "/saved"
    },
    {
      "label": "Senior Product Designer"
    }
  ],
  "layout": "trail",
  "separator": "chevron",
  "collapse": "never",
  "maxItems": 4,
  "current": false,
  "disabled": false,
  "truncate": 240,
  "size": "md",
  "ariaLabel": "Breadcrumb"
},
	argTypes: {
		items: { control: "object" },
		layout: { control: "select", options: ["trail", "back"] },
		separator: { control: "select", options: ["chevron", "slash", "arrow"] },
		collapse: { control: "select", options: ["never", "auto", "always"] },
		maxItems: { control: "number" },
		current: { control: "boolean" },
		disabled: { control: "boolean" },
		truncate: { control: "number" },
		size: { control: "select", options: ["sm", "md"] },
		ariaLabel: { control: "text" },
		onNavigate: { action: "onNavigate" }
	},
};

export default meta;
type Story = StoryObj<BreadcrumbComponent>;

export const Default: Story = {};

export const Back: Story = {
	args: {
		  "layout": "back"
		},
};

export const Collapsed: Story = {
	args: {
		  "collapse": "always",
		  "items": [
		    {
		      "label": "Home",
		      "href": "/"
		    },
		    {
		      "label": "Jobs",
		      "href": "/jobs"
		    },
		    {
		      "label": "Saved",
		      "href": "/saved"
		    },
		    {
		      "label": "Design",
		      "href": "/d"
		    },
		    {
		      "label": "Detail"
		    }
		  ]
		},
};
