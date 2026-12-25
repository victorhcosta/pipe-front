import type { Meta, StoryObj } from "@storybook/angular-vite";

import { ToastComponent } from "./toast.component";

const meta: Meta<ToastComponent> = {
	title: "Components/Composites/Toast",
	component: ToastComponent,
	tags: ["autodocs"],
	args: {
  "intent": "success",
  "layout": "title + description",
  "title": "Application sent",
  "description": "Your application was sent.",
  "actionLabel": "Undo",
  "dismissible": true,
  "position": "bottom-right",
  "viewport": "desktop",
  "role": "status"
},
	argTypes: {
		intent: { control: "select", options: ["success", "info", "warning", "danger", "neutral"] },
		layout: { control: "select", options: ["title", "title + description", "with action", "with close"] },
		title: { control: "text" },
		description: { control: "text" },
		actionLabel: { control: "text" },
		dismissible: { control: "boolean" },
		position: { control: "select", options: ["top-right", "top-left", "bottom-right", "bottom-left"] },
		viewport: { control: "select", options: ["desktop", "mobile"] },
		role: { control: "select", options: ["status", "alert"] },
		onDismiss: { action: "onDismiss" },
		actionClick: { action: "actionClick" }
	},
};

export default meta;
type Story = StoryObj<ToastComponent>;

export const Default: Story = {};

export const Danger: Story = {
	args: {
		  "intent": "danger",
		  "title": "Upload failed",
		  "description": "Try again."
		},
};

export const Mobile: Story = {
	args: {
		  "viewport": "mobile"
		},
};

export const TitleOnly: Story = {
	args: {
		  "layout": "title"
		},
};
