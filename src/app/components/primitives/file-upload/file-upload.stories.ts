import type { Meta, StoryObj } from "@storybook/angular-vite";

import { FileUploadComponent } from "./file-upload.component";

const sampleFile = new File(["curriculum"], "curriculo.pdf", {
	type: "application/pdf",
});

const meta: Meta<FileUploadComponent> = {
	title: "Components/Primitives/FileUpload",
	component: FileUploadComponent,
	tags: ["autodocs"],
	argTypes: {
		variant: {
			control: "select",
			options: ["dropzone", "compact"],
			description: "Large drop target or an inline trigger with the filename",
		},
		size: {
			control: "select",
			options: ["sm", "default", "lg"],
			description: "Dropzone height, icon, and text scale",
		},
		accept: {
			control: "text",
			description: "Comma list of MIME types or extensions",
		},
		multiple: {
			control: "boolean",
			description: "Allow selecting more than one file",
		},
		maxSize: {
			control: "number",
			description: "Maximum bytes per file",
		},
		maxFiles: {
			control: "number",
			description: "Maximum number of files",
		},
		label: { control: "text", description: "Visible label and accessible name" },
		description: {
			control: "text",
			description: "Helper text describing accepted types and size",
		},
		error: {
			control: "text",
			description: "Rejection message shown below the control",
		},
		name: { control: "text", description: "Form field name" },
		required: { control: "boolean", description: "At least one file is required" },
		disabled: { control: "boolean", description: "Disables the control" },
		uploading: {
			control: "boolean",
			description: "Shows per-file progress and aria-busy",
		},
		onFilesChange: {
			action: "filesChanged",
			description: "Called with the accepted files after add or remove",
		},
		onReject: {
			action: "rejected",
			description: "Called with a rejected file and the reason",
		},
	},
	args: {
		variant: "dropzone",
		size: "default",
		accept: ".pdf,.doc,.docx",
		multiple: false,
		maxSize: 10 * 1024 * 1024,
		maxFiles: 1,
		label: "Currículo",
		description: "PDF ou DOCX até 10 MB",
		error: "",
		name: "resume",
		required: false,
		disabled: false,
		uploading: false,
	},
};

export default meta;
type Story = StoryObj<FileUploadComponent>;

export const Default: Story = {};

export const Compact: Story = {
	args: {
		variant: "compact",
		label: "Currículo",
		defaultValue: [sampleFile],
	},
};

export const Error: Story = {
	args: {
		error: "File must be under 10 MB",
		defaultValue: [sampleFile],
	},
};

export const Uploading: Story = {
	args: {
		uploading: true,
		defaultValue: [sampleFile],
	},
};

export const Disabled: Story = {
	args: {
		disabled: true,
	},
};
