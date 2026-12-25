import type { Meta, StoryObj } from "@storybook/angular-vite";

import { AvatarComponent } from "./avatar.component";

const avatarImage =
	"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'%3E%3Crect width='80' height='80' fill='%23e8f5f0'/%3E%3Ccircle cx='40' cy='30' r='14' fill='%23087f5b'/%3E%3Cpath d='M14 72a26 26 0 0 1 52 0z' fill='%23087f5b'/%3E%3C/svg%3E";

const meta: Meta<AvatarComponent> = {
	title: "Components/Primitives/Avatar",
	component: AvatarComponent,
	tags: ["autodocs"],
	argTypes: {
		type: {
			control: "select",
			options: ["image", "initials", "icon"],
			description: "Which content fills the shape",
		},
		size: {
			control: "select",
			options: ["xs", "sm", "default", "lg", "xl"],
			description: "Circle, initials, and icon scale",
		},
		shape: {
			control: "select",
			options: ["circle", "rounded"],
			description: "Circle for people; rounded for orgs or marks",
		},
		src: { control: "text", description: "Image URL for the image type" },
		alt: { control: "text", description: "Alt text for the image" },
		name: {
			control: "text",
			description: "Full name used to derive initials and accessible name",
		},
		initials: {
			control: "text",
			description: "Explicit initials overriding derived ones",
		},
		fallback: {
			control: "select",
			options: ["image", "initials", "icon"],
			description: "Shown while the image loads or when it fails",
		},
		status: {
			control: "select",
			options: ["online", "offline", "busy", "away", "none"],
			description: "Presence dot at the bottom-right",
		},
		statusLabel: {
			control: "text",
			description: "Text alternative for the status",
		},
		onError: {
			action: "imageError",
			description: "Called when the image fails to load",
		},
	},
	args: {
		type: "initials",
		size: "default",
		shape: "circle",
		src: "",
		alt: "",
		name: "Ana Costa",
		initials: "",
		fallback: "initials",
		status: "none",
		statusLabel: "",
	},
};

export default meta;
type Story = StoryObj<AvatarComponent>;

export const Default: Story = {};

export const Image: Story = {
	args: {
		type: "image",
		src: avatarImage,
		alt: "Ana Costa",
		name: "Ana Costa",
	},
};

export const Icon: Story = {
	args: {
		type: "icon",
		name: "Time de produto",
	},
};

export const Rounded: Story = {
	args: {
		name: "Pipe",
		shape: "rounded",
		size: "lg",
	},
};

export const Status: Story = {
	args: {
		name: "Lucas Pereira",
		status: "online",
		statusLabel: "Online",
	},
};
