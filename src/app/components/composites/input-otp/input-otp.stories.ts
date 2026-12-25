import type { Meta, StoryObj } from "@storybook/angular-vite";

import { InputOtpComponent } from "./input-otp.component";

const meta: Meta<InputOtpComponent> = {
	title: "Components/Composites/InputOtp",
	component: InputOtpComponent,
	tags: ["autodocs"],
	argTypes: {
		length: {
			control: "select",
			options: [4, 6],
			description: "Number of digit cells in the code entry",
		},
		size: {
			control: "select",
			options: ["default", "sm"],
			description: "Cell dimensions",
		},
		masked: { control: "boolean", description: "Shows bullets instead of digits" },
		autoFocus: {
			control: "boolean",
			description: "Moves focus to the next cell on digit entry",
		},
		disabled: { control: "boolean", description: "Disables all cells" },
		error: { control: "boolean", description: "Shows danger borders and an error message" },
		ariaLabel: { control: "text", description: "Accessible name for the group" },
		cellAriaLabel: { control: "text", description: "Accessible label pattern for cells" },
		onComplete: { action: "completed", description: "Fired when all cells are filled" },
		onChange: { action: "changed", description: "Fired on each digit change" },
	},
	args: {
		length: 6,
		size: "default",
		masked: false,
		autoFocus: true,
		disabled: false,
		error: false,
		ariaLabel: "Código de verificação",
		cellAriaLabel: "Digit {index} of {length}",
	},
};

export default meta;
type Story = StoryObj<InputOtpComponent>;

export const Default: Story = {};

export const FourDigits: Story = {
	args: { length: 4 },
};

export const Small: Story = {
	args: { size: "sm" },
};

export const ErrorState: Story = {
	args: { error: true },
};

export const Masked: Story = {
	args: { masked: true },
};

export const Disabled: Story = {
	args: { disabled: true },
};
