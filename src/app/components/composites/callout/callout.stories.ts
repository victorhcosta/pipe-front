import type { Meta, StoryObj } from "@storybook/angular-vite";

import { CalloutComponent } from "./callout.component";

const meta: Meta<CalloutComponent> = {
	title: "Components/Composites/Callout",
	component: CalloutComponent,
	tags: ["autodocs"],
	argTypes: {
		type: {
			control: "select",
			options: ["info", "success", "warning", "danger"],
			description: "Semantic variant of the callout",
		},
		size: {
			control: "select",
			options: ["default", "sm"],
			description: "Controls typography, icon size and padding",
		},
		title: { control: "text", description: "Optional bold heading" },
		body: { control: "text", description: "Body text content" },
		dismissible: {
			control: "boolean",
			description: "Shows the dismiss button",
		},
		role: {
			control: "select",
			options: ["status", "alert", "region"],
			description: "ARIA role (danger is always announced as alert)",
		},
		onDismiss: { action: "dismissed", description: "Dismiss handler" },
	},
	args: {
		type: "info",
		size: "default",
		title: "Metas públicas aparecem no seu perfil",
		body: "Pessoas que visitam seu perfil podem ver estas metas. Você pode mudar isso quando quiser.",
		dismissible: false,
		role: "status",
	},
};

export default meta;
type Story = StoryObj<CalloutComponent>;

export const Default: Story = {};

export const WithTitle: Story = {
	args: {
		type: "success",
		title: "Perfil atualizado",
		body: "Suas alterações foram salvas com sucesso.",
	},
};

export const Plain: Story = {
	args: {
		type: "info",
		title: "",
		body: "Você pode alterar essas preferências a qualquer momento.",
	},
};

export const Warning: Story = {
	args: {
		type: "warning",
		title: "Poucas vagas salvas",
		body: "Salve mais vagas para receber recomendações melhores.",
	},
};

export const Danger: Story = {
	args: {
		type: "danger",
		title: "Não foi possível salvar",
		body: "Revise os campos destacados e tente novamente.",
	},
};

export const Small: Story = {
	args: {
		size: "sm",
		type: "info",
		body: "Texto pequeno para espaços compactos.",
	},
};

export const Dismissible: Story = {
	args: {
		type: "warning",
		dismissible: true,
		title: "Meta próxima do prazo",
		body: "Faltam 3 dias para concluir esta meta.",
	},
};
