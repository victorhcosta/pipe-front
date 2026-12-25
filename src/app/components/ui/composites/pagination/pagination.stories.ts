import type { Meta, StoryObj } from "@storybook/angular-vite";

import { PaginationComponent } from "./pagination.component";

const meta: Meta<PaginationComponent> = {
	title: "Components/Composites/Pagination",
	component: PaginationComponent,
	tags: ["autodocs"],
	args: {
  "type": "numbered",
  "currentPage": 1,
  "totalItems": 87,
  "pageSize": 10,
  "pageSizeOptions": [
    10,
    25,
    50
  ],
  "siblingCount": 1,
  "showSummary": true,
  "size": "default",
  "disabled": false,
  "ariaLabel": "Pagination"
},
	argTypes: {
		type: { control: "select", options: ["numbered", "compact", "with-page-size"] },
		currentPage: { control: "number" },
		totalItems: { control: "number" },
		pageSize: { control: "number" },
		pageSizeOptions: { control: "object" },
		siblingCount: { control: "number" },
		showSummary: { control: "boolean" },
		size: { control: "select", options: ["default", "sm"] },
		disabled: { control: "boolean" },
		ariaLabel: { control: "text" },
		onPageChange: { action: "onPageChange" }
	},
};

export default meta;
type Story = StoryObj<PaginationComponent>;

export const Default: Story = {};

export const Compact: Story = {
	args: {
		  "type": "compact"
		},
};

export const WithPageSize: Story = {
	args: {
		  "type": "with-page-size"
		},
};

export const Small: Story = {
	args: {
		  "size": "sm"
		},
};
