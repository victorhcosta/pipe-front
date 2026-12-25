import type { Meta, StoryObj } from "@storybook/angular-vite";

import { CommandPaletteComponent } from "./command-palette.component";

const meta: Meta<CommandPaletteComponent> = {
	title: "Components/Composites/Command Palette",
	component: CommandPaletteComponent,
	tags: ["autodocs"],
	args: {
  "open": true,
  "query": "",
  "groups": [
    {
      "label": "Actions",
      "items": [
        {
          "key": "new-goal",
          "label": "New goal",
          "icon": "+",
          "shortcut": "G"
        },
        {
          "key": "search",
          "label": "Search applications",
          "icon": "⌕",
          "shortcut": "/"
        }
      ]
    }
  ],
  "placeholder": "Type a command or search",
  "emptyMessage": "No results",
  "loading": false,
  "hotkey": "⌘K / Ctrl+K",
  "closeOnSelect": true
},
	argTypes: {
		open: { control: "boolean" },
		query: { control: "text" },
		groups: { control: "object" },
		placeholder: { control: "text" },
		emptyMessage: { control: "text" },
		loading: { control: "boolean" },
		hotkey: { control: "text" },
		closeOnSelect: { control: "boolean" },
		onSelect: { action: "onSelect" },
		onOpenChange: { action: "onOpenChange" }
	},
};

export default meta;
type Story = StoryObj<CommandPaletteComponent>;

export const Default: Story = {};

export const Loading: Story = {
	args: {
		  "loading": true
		},
};

export const Empty: Story = {
	args: {
		  "query": "zzz"
		},
};
