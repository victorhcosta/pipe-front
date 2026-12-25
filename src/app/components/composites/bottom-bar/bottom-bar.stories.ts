import type { Meta, StoryObj } from "@storybook/angular-vite";

import { BottomBarComponent } from "./bottom-bar.component";

const meta: Meta<BottomBarComponent> = {
	title: "Components/Composites/Bottom Bar",
	component: BottomBarComponent,
	tags: ["autodocs"],
	args: {
  "type": "tabs",
  "size": "default",
  "items": [
    {
      "label": "Início",
      "icon": "⌂",
      "href": "#"
    },
    {
      "label": "IDP",
      "icon": "◎"
    },
    {
      "label": "Metas",
      "icon": "◈"
    },
    {
      "label": "Notificações",
      "icon": "◔",
      "badgeCount": 3
    },
    {
      "label": "Perfil",
      "icon": "◉"
    }
  ],
  "activeIndex": 0,
  "safeAreaInset": true,
  "ariaLabel": "Primary",
  "hidden": false
},
	argTypes: {
		type: { control: "select", options: ["tabs", "center-action", "badges"] },
		size: { control: "select", options: ["default", "sm"] },
		items: { control: "object" },
		activeIndex: { control: "number" },
		safeAreaInset: { control: "boolean" },
		ariaLabel: { control: "text" },
		hidden: { control: "boolean" },
		onItemPress: { action: "onItemPress" }
	},
};

export default meta;
type Story = StoryObj<BottomBarComponent>;

export const Default: Story = {};

export const CenterAction: Story = {
	args: {
		  "type": "center-action"
		},
};

export const Small: Story = {
	args: {
		  "size": "sm"
		},
};

export const Hidden: Story = {
	args: {
		  "hidden": true
		},
};
