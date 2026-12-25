import type { Meta, StoryObj } from "@storybook/angular-vite";

import { CarouselComponent } from "./carousel.component";

const meta: Meta<CarouselComponent> = {
	title: "Components/Composites/Carousel",
	component: CarouselComponent,
	tags: ["autodocs"],
	args: {
  "type": "single",
  "controls": "both",
  "slidesPerView": 1,
  "loop": false,
  "autoplay": false,
  "interval": 5000,
  "pauseOnHover": true,
  "pauseOnFocus": true,
  "showPositionLabel": false,
  "label": "Carousel",
  "slides": [
    {
      "title": "Slide 1",
      "description": "First slide"
    },
    {
      "title": "Slide 2",
      "description": "Second slide"
    },
    {
      "title": "Slide 3",
      "description": "Third slide"
    }
  ]
},
	argTypes: {
		type: { control: "select", options: ["single", "multi-item"] },
		controls: { control: "select", options: ["arrows", "dots", "both", "none"] },
		slidesPerView: { control: "number" },
		loop: { control: "boolean" },
		autoplay: { control: "boolean" },
		interval: { control: "number" },
		pauseOnHover: { control: "boolean" },
		pauseOnFocus: { control: "boolean" },
		showPositionLabel: { control: "boolean" },
		label: { control: "text" },
		slides: { control: "object" },
		onSlideChange: { action: "onSlideChange" }
	},
};

export default meta;
type Story = StoryObj<CarouselComponent>;

export const Default: Story = {};

export const Dots: Story = {
	args: {
		  "controls": "dots",
		  "showPositionLabel": true
		},
};

export const MultiItem: Story = {
	args: {
		  "type": "multi-item",
		  "slidesPerView": 2
		},
};
