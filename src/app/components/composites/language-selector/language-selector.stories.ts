import type { Meta, StoryObj } from "@storybook/angular-vite";

import { LanguageSelectorComponent } from "./language-selector.component";

const meta: Meta<LanguageSelectorComponent> = {
	title: "Components/Composites/LanguageSelector",
	component: LanguageSelectorComponent,
	tags: ["autodocs"],
	argTypes: {
		value: {
			control: "select",
			options: ["PT", "EN"],
			description: "Locale shown in the trigger",
		},
		options: { control: "object", description: "Manual locale options" },
		onOpenFocus: {
			control: "boolean",
			description: "Moves focus to the selected option on open",
		},
		compact: { control: "boolean", description: "Compact trigger for dense headers" },
		open: { control: "boolean", description: "Controlled open state" },
		valueChange: { action: "valueChanged", description: "Emitted when locale changes" },
		openChange: { action: "openChanged", description: "Emitted when menu opens or closes" },
	},
	args: {
		value: "EN",
		options: ["PT", "EN"],
		onOpenFocus: true,
		compact: false,
		open: false,
	},
};

export default meta;
type Story = StoryObj<LanguageSelectorComponent>;

export const Default: Story = {};

export const PortugueseSelected: Story = {
	args: { value: "PT" },
};

export const Open: Story = {
	args: { open: true, value: "EN" },
};

export const Compact: Story = {
	args: { compact: true, value: "PT" },
};
