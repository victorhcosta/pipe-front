import type { Meta, StoryObj } from "@storybook/angular-vite";

import { MessageComponent } from "./message.component";

const meta: Meta<MessageComponent> = {
	title: "Components/Composites/Message",
	component: MessageComponent,
	tags: ["autodocs"],
	argTypes: {
		type: {
			control: "select",
			options: ["direct", "system"],
			description: "Leading element style",
		},
		size: {
			control: "select",
			options: ["default", "sm"],
			description: "Row density",
		},
		state: {
			control: "select",
			options: ["unread", "read", "muted", "selected"],
			description: "Conversation state",
		},
		sender: { control: "text", description: "Sender display name" },
		role: { control: "text", description: "Sender role label" },
		preview: { control: "text", description: "Message preview text" },
		timestamp: { control: "text", description: "Visible timestamp" },
		datetime: { control: "text", description: "Machine-readable datetime" },
		attachment: { control: "boolean", description: "Shows attachment chip" },
		attachmentName: { control: "text", description: "Attachment file name" },
		actions: {
			control: "select",
			options: ["none", "hover"],
			description: "Row hover actions",
		},
		grouping: {
			control: "select",
			options: ["none", "header"],
			description: "Optional grouping header above the row",
		},
		groupingLabel: { control: "text", description: "Grouping header text" },
		onOpen: { action: "opened", description: "Row activated" },
		onReply: { action: "replied", description: "Reply action clicked" },
		onArchive: { action: "archived", description: "Archive action clicked" },
	},
	args: {
		type: "direct",
		size: "default",
		state: "unread",
		sender: "Ana Souza",
		role: "Mentor(a)",
		preview: "Feedback from the mock interview",
		timestamp: "14:32",
		datetime: "2026-10-14T14:32",
		attachment: false,
		attachmentName: "interview-feedback.pdf",
		actions: "none",
		grouping: "none",
		groupingLabel: "Hoje",
	},
};

export default meta;
type Story = StoryObj<MessageComponent>;

export const Default: Story = {};

export const Read: Story = {
	args: { state: "read", preview: "Good luck with the technical interview!" },
};

export const Selected: Story = {
	args: { state: "selected" },
};

export const System: Story = {
	args: {
		type: "system",
		sender: "Pipe",
		role: "",
		preview: "Scheduled maintenance tonight at 22:00.",
		state: "read",
	},
};

export const WithAttachment: Story = {
	args: {
		attachment: true,
		actions: "hover",
	},
};

export const Compact: Story = {
	args: { size: "sm", grouping: "header", groupingLabel: "Hoje" },
};
