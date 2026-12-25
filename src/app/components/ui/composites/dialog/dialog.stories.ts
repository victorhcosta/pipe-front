import type { Meta, StoryObj } from "@storybook/angular-vite";

import { DialogComponent } from "./dialog.component";

const meta: Meta<DialogComponent> = {
	title: "Components/Composites/Dialog",
	component: DialogComponent,
	tags: ["autodocs"],
	argTypes: {
		open: { control: "boolean", description: "Controlled visibility" },
		size: {
			control: "select",
			options: ["sm", "default", "lg", "full"],
			description: "Maximum panel width",
		},
		type: {
			control: "select",
			options: ["default", "alert", "form"],
			description: "Content structure, alert uses alertdialog role",
		},
		title: { control: "text", description: "Header title wired to aria-labelledby" },
		description: { control: "text", description: "Header description wired to aria-describedby" },
		showClose: { control: "boolean", description: "Shows the close button" },
		closeOnOverlay: { control: "boolean", description: "Closes when the overlay is clicked" },
		closeOnEscape: { control: "boolean", description: "Closes when Escape is pressed" },
		loading: { control: "boolean", description: "Marks the dialog busy" },
		openChange: { action: "openChange", description: "Called with the next open state" },
	},
	args: {
		open: true,
		size: "default",
		type: "default",
		title: "Salvar alterações",
		description: "Revise os dados antes de confirmar.",
		showClose: true,
		closeOnOverlay: true,
		closeOnEscape: true,
		loading: false,
	},
};

export default meta;
type Story = StoryObj<DialogComponent>;

export const Default: Story = {
	args: {
		title: "Salvar alterações",
		description: "Revise os dados antes de confirmar.",
	},
};

export const Small: Story = {
	args: {
		size: "sm",
		title: "Remover candidatura",
		description: "Esta ação não pode ser desfeita.",
	},
};

export const Large: Story = {
	args: {
		size: "lg",
		type: "form",
		title: "Nova candidatura",
		description: "Preencha os campos da vaga.",
	},
};

export const Alert: Story = {
	args: {
		type: "alert",
		title: "Excluir currículo?",
		description: "O currículo será removido permanentemente.",
		showClose: false,
	},
};

export const Loading: Story = {
	args: {
		loading: true,
		title: "Enviando candidatura",
		description: "Aguarde enquanto salvamos suas informações.",
		showClose: false,
		closeOnOverlay: false,
		closeOnEscape: false,
	},
};
