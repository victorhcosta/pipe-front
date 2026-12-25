import type { Meta, StoryObj } from "@storybook/angular-vite";

import { PageFooterComponent } from "./page-footer.component";

const meta: Meta<PageFooterComponent> = {
	title: "Components/Patterns/Page Footer",
	component: PageFooterComponent,
	tags: ["autodocs"],
	args: {
  "type": "full",
  "composition": "links",
  "brand": "text",
  "columns": [
    {
      "title": "Produto",
      "links": [
        {
          "label": "Início",
          "href": "/"
        },
        {
          "label": "Metas",
          "href": "/goals"
        }
      ]
    },
    {
      "title": "Legal",
      "links": [
        {
          "label": "Privacidade",
          "href": "/privacy"
        }
      ]
    }
  ],
  "locale": "Português (BR)",
  "legal": "© 2026 Guiar"
},
	argTypes: {
		type: { control: "select", options: ["full", "compact", "minimal"] },
		composition: { control: "select", options: ["links", "locale"] },
		brand: { control: "select", options: ["text", "hidden"] },
		columns: { control: "object" },
		locale: { control: "text" },
		legal: { control: "text" }
	},
};

export default meta;
type Story = StoryObj<PageFooterComponent>;

export const Default: Story = {};

export const Compact: Story = {
	args: {
		  "type": "compact"
		},
};

export const Minimal: Story = {
	args: {
		  "type": "minimal"
		},
};

export const HiddenBrand: Story = {
	args: {
		  "brand": "hidden"
		},
};
