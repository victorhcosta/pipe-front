import type { Meta, StoryObj } from "@storybook/angular-vite";

import { BeaconComponent } from "./beacon.component";

const meta: Meta<BeaconComponent> = {
	title: "Components/Primitives/Beacon",
	component: BeaconComponent,
	tags: ["autodocs"],
	argTypes: {
		color: {
			control: "select",
			options: ["brand", "success", "warning", "danger", "neutral"],
			description: "Semantic color family of the dot",
		},
		size: {
			control: "select",
			options: ["sm", "md", "lg"],
			description: "Dot diameter: 6px, 8px, or 10px",
		},
		state: {
			control: "select",
			options: ["static", "halo", "pulse"],
			description: "Plain dot, halo ring, or pulsing ring",
		},
		pulseDuration: {
			control: "number",
			description: "Length of one pulse cycle in milliseconds",
		},
		label: {
			control: "text",
			description: "Text alternative when the beacon carries meaning",
		},
		hidden: {
			control: "boolean",
			description: "Removes the dot without changing the trigger",
		},
		offset: {
			control: "number",
			description: "How far the dot sits outside the trigger corner",
		},
		decorative: {
			control: "boolean",
			description: "Marks the dot aria-hidden when it adds no meaning",
		},
	},
	args: {
		color: "brand",
		size: "md",
		state: "static",
		pulseDuration: 1600,
		label: "",
		hidden: false,
		offset: -4,
		decorative: true,
	},
};

export default meta;
type Story = StoryObj<BeaconComponent>;

export const Default: Story = {};

export const Success: Story = {
	args: {
		color: "success",
		size: "lg",
	},
};

export const Halo: Story = {
	args: {
		color: "warning",
		state: "halo",
	},
};

export const Pulse: Story = {
	args: {
		state: "pulse",
		pulseDuration: 1600,
	},
};

export const Meaningful: Story = {
	args: {
		color: "danger",
		state: "halo",
		decorative: false,
		label: "2 novas notificações",
	},
};
