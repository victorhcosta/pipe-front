import type { Meta, StoryObj } from "@storybook/angular-vite";

import { SystemPageTemplateComponent } from "./system-page-template.component";

const meta: Meta<SystemPageTemplateComponent> = {
	title: "Components/Patterns/System Page Template",
	component: SystemPageTemplateComponent,
	tags: ["autodocs"],
	args: {
  "code": 404,
  "statusCode": 404,
  "title": "",
  "description": "",
  "actionLabel": "Voltar ao início",
  "contentMaxWidth": 960,
  "footer": "slim"
},
	argTypes: {
		code: { control: "select", options: [404, 500] },
		statusCode: { control: "select", options: [404, 500] },
		title: { control: "text" },
		description: { control: "text" },
		actionLabel: { control: "text" },
		contentMaxWidth: { control: "number" },
		footer: { control: "select", options: ["slim", "full"] },
		onAction: { action: "onAction" }
	},
};

export default meta;
type Story = StoryObj<SystemPageTemplateComponent>;

export const Default: Story = {};

export const Error500: Story = {
	args: {
		  "code": 500,
		  "statusCode": 500,
		  "title": "Erro interno",
		  "actionLabel": "Tentar novamente"
		},
};

export const Custom404: Story = {
	args: {
		  "title": "Página perdida"
		},
};
