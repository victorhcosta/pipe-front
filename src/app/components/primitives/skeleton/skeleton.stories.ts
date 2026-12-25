import type { Meta, StoryObj } from "@storybook/angular-vite";

import { SkeletonComponent } from "./skeleton.component";

const meta: Meta<SkeletonComponent> = {
	title: "Components/Primitives/Skeleton",
	component: SkeletonComponent,
	tags: ["autodocs"],
	argTypes: {
		type: {
			control: "select",
			options: ["text", "circle", "rect"],
			description: "Shape of the placeholder",
		},
		animation: {
			control: "select",
			options: ["shimmer", "pulse", "none"],
			description: "Movement; none is required under prefers-reduced-motion",
		},
		width: {
			control: "text",
			description: "Placeholder width as pixels or fill_container",
		},
		height: {
			control: "text",
			description: "Placeholder height as pixels or variable",
		},
		radius: {
			control: "select",
			options: ["radius-sm", "radius-md", "radius-lg", "radius-xl", "radius-full"],
			description: "Corner radius token",
		},
		lines: {
			control: "number",
			description: "Stack of text lines of varied width",
		},
		ariaLabel: {
			control: "text",
			description: "Status text for the surrounding live region",
		},
		size: {
			control: "select",
			options: ["sm", "default", "lg"],
			description: "Line height or circle diameter",
		},
		element: {
			control: "select",
			options: ["div", "span"],
			description: "Inline span for text lines inside a paragraph",
		},
	},
	args: {
		type: "text",
		animation: "shimmer",
		width: "fill_container",
		height: null,
		radius: "radius-sm",
		lines: 0,
		ariaLabel: "Loading",
		size: "default",
		element: "div",
	},
};

export default meta;
type Story = StoryObj<SkeletonComponent>;

export const Default: Story = {};

export const Circle: Story = {
	args: {
		type: "circle",
		size: "lg",
	},
};

export const Rect: Story = {
	args: {
		type: "rect",
		height: 96,
		radius: "radius-md",
	},
};

export const Pulse: Story = {
	args: {
		animation: "pulse",
		lines: 2,
	},
};

export const Lines: Story = {
	args: {
		lines: 3,
		width: "fill_container",
	},
};
