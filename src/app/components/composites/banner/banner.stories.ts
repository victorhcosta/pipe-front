import type { Meta, StoryObj } from "@storybook/angular-vite";

import { BannerComponent } from "./banner.component";

const meta: Meta<BannerComponent> = {
	title: "Components/Composites/Banner",
	component: BannerComponent,
	tags: ["autodocs"],
	args: {
  "layout": "image-right",
  "size": "md",
  "state": "default",
  "headline": "Meet your next career plan",
  "body": "Track goals and evidence in one place.",
  "eyebrow": "New feature",
  "ctaLabel": "Get started",
  "secondaryCtaLabel": "Learn more",
  "imageSrc": "",
  "imageAlt": "",
  "dismissible": false
},
	argTypes: {
		layout: { control: "select", options: ["image-right", "image-left", "image-background"] },
		size: { control: "select", options: ["sm", "md", "lg"] },
		state: { control: "select", options: ["default", "with-cta", "dismissible", "compact"] },
		headline: { control: "text" },
		body: { control: "text" },
		eyebrow: { control: "text" },
		ctaLabel: { control: "text" },
		secondaryCtaLabel: { control: "text" },
		imageSrc: { control: "text" },
		imageAlt: { control: "text" },
		dismissible: { control: "boolean" },
		onCta: { action: "onCta" },
		onSecondaryCta: { action: "onSecondaryCta" },
		onDismiss: { action: "onDismiss" }
	},
};

export default meta;
type Story = StoryObj<BannerComponent>;

export const Default: Story = {};

export const WithCta: Story = {
	args: {
		  "state": "with-cta"
		},
};

export const Dismissible: Story = {
	args: {
		  "state": "dismissible",
		  "dismissible": true
		},
};

export const Compact: Story = {
	args: {
		  "state": "compact"
		},
};
