import type { Meta, StoryObj } from "@storybook/angular-vite";

import { PageHeaderComponent } from "./page-header.component";

const meta: Meta<PageHeaderComponent> = {
	title: "Components/Patterns/Page Header",
	component: PageHeaderComponent,
	tags: ["autodocs"],
	args: {
  "type": "public",
  "sticky": false,
  "scrolled": false,
  "idpContext": false,
  "notifications": false,
  "accountMenu": false,
  "activeItem": "",
  "mobileMenu": false,
  "menuOpen": false,
  "search": true,
  "quickAction": true,
  "navItems": [
    {
      "id": "product",
      "label": "Product"
    },
    {
      "id": "start",
      "label": "Start guide"
    },
    {
      "id": "faq",
      "label": "FAQ"
    }
  ],
  "breadcrumb": [
    "Home",
    "IDP",
    "Goals"
  ]
},
	argTypes: {
		type: { control: "select", options: ["public", "app", "minimal"] },
		sticky: { control: "boolean" },
		scrolled: { control: "boolean" },
		idpContext: { control: "boolean" },
		notifications: { control: "boolean" },
		accountMenu: { control: "boolean" },
		activeItem: { control: "text" },
		mobileMenu: { control: "boolean" },
		menuOpen: { control: "boolean" },
		search: { control: "boolean" },
		quickAction: { control: "boolean" },
		navItems: { control: "object" },
		breadcrumb: { control: "object" },
		onNavigate: { action: "onNavigate" },
		onSearch: { action: "onSearch" },
		onMenuToggle: { action: "onMenuToggle" },
		onNotifications: { action: "onNotifications" },
		onAccount: { action: "onAccount" },
		onQuickAction: { action: "onQuickAction" }
	},
};

export default meta;
type Story = StoryObj<PageHeaderComponent>;

export const Default: Story = {};

export const App: Story = {
	args: {
		  "type": "app",
		  "accountMenu": true,
		  "notifications": true,
		  "idpContext": true
		},
};

export const Minimal: Story = {
	args: {
		  "type": "minimal"
		},
};

export const Mobile: Story = {
	args: {
		  "mobileMenu": true
		},
};
