import type { Meta, StoryObj } from "@storybook/angular-vite";

import { EmptyComponent } from "./empty.component";

const meta: Meta<EmptyComponent> = {
	title: "Components/Composites/Empty",
	component: EmptyComponent,
	tags: ["autodocs"],
	argTypes: {
		size: {
			control: "select",
			options: ["sm", "md", "lg"],
			description: "Scales illustration and typography",
		},
		state: {
			control: "select",
			options: ["default", "with-action", "with-secondary-action", "compact"],
			description: "Controls CTA layout and illustration presence",
		},
		illustration: {
			control: "select",
			options: ["inbox", "file-check", "filter", "search-x"],
			description: "Decorative illustration key",
		},
		title: { control: "text", description: "Heading text" },
		description: { control: "text", description: "Supporting text" },
		headingLevel: {
			control: "select",
			options: [2, 3],
			description: "Heading level for the title",
		},
		onAction: { action: "action", description: "Fired when an action is clicked" },
	},
	args: {
		size: "md",
		state: "default",
		illustration: "file-check",
		title: "Nenhuma candidatura ainda",
		description: "Quando você salvar uma vaga, ela aparecerá aqui.",
		primaryAction: null,
		secondaryAction: null,
		headingLevel: 2,
	},
};

export default meta;
type Story = StoryObj<EmptyComponent>;

export const Default: Story = {};

export const WithAction: Story = {
	args: {
		state: "with-action",
		illustration: "file-check",
		title: "Comece se candidatando a vagas",
		description: "Encontre vagas compatíveis com seu perfil e acompanhe cada etapa.",
		primaryAction: { label: "Explorar vagas" },
	},
};

export const WithSecondaryAction: Story = {
	args: {
		state: "with-secondary-action",
		illustration: "filter",
		title: "Nenhuma busca salva",
		description: "Salve filtros para receber alertas de novas vagas.",
		primaryAction: { label: "Criar filtro" },
		secondaryAction: { label: "Busca rápida" },
	},
};

export const Compact: Story = {
	args: {
		state: "compact",
		size: "sm",
		title: "Sem resultados para 'React'",
		description: "Tente remover um filtro ou buscar por outro termo.",
	},
};

export const Small: Story = {
	args: {
		size: "sm",
		title: "Nenhuma mensagem",
		description: "Suas conversas com recrutadores aparecerão aqui.",
	},
};

export const Large: Story = {
	args: {
		size: "lg",
		illustration: "search-x",
		title: "Nada encontrado",
		description: "Não encontramos vagas com esses critérios. Ajuste sua busca.",
		primaryAction: { label: "Limpar filtros" },
	},
};
