import type { Meta, StoryObj } from "@storybook/angular-vite";

import { SidebarComponent } from "./sidebar.component";

const meta: Meta<SidebarComponent> = {
	title: "Components/Patterns/Sidebar",
	component: SidebarComponent,
	tags: ["autodocs"],
	args: {
  "layout": "persistent",
  "width": "md",
  "collapsed": false,
  "activeSection": "home",
  "sections": [
    {
      "id": "home",
      "label": "Início",
      "icon": "⌂"
    },
    {
      "id": "idp",
      "label": "IDP",
      "icon": "◎"
    },
    {
      "id": "metas",
      "label": "Metas",
      "icon": "◈"
    },
    {
      "id": "notificacoes",
      "label": "Notificações",
      "icon": "◔",
      "badge": 3
    }
  ],
  "ariaLabel": "Main navigation"
},
	argTypes: {
		layout: { control: "select", options: ["persistent", "overlay"] },
		width: { control: "select", options: ["sm", "md", "lg"] },
		collapsed: { control: "boolean" },
		activeSection: { control: "text" },
		sections: { control: "object" },
		ariaLabel: { control: "text" },
		onNavigate: { action: "onNavigate" },
		onToggleCollapse: { action: "onToggleCollapse" }
	},
};

export default meta;
type Story = StoryObj<SidebarComponent>;

export const Default: Story = {};

export const Collapsed: Story = {
	args: {
		  "collapsed": true
		},
};

export const Large: Story = {
	args: {
		  "width": "lg",
		  "activeSection": "metas"
		},
};
