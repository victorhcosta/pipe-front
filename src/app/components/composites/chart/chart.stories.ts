import type { Meta, StoryObj } from "@storybook/angular-vite";

import { ChartComponent } from "./chart.component";

const meta: Meta<ChartComponent> = {
	title: "Components/Composites/Chart",
	component: ChartComponent,
	tags: ["autodocs"],
	args: {
  "type": "bar",
  "size": "md",
  "state": "default",
  "title": "Aplicações por semana",
  "subtitle": "Últimas 4 semanas",
  "data": [
    12,
    18,
    8,
    15
  ],
  "labels": [
    "Sem 1",
    "Sem 2",
    "Sem 3",
    "Sem 4"
  ],
  "yAxisLabel": "Aplicações",
  "showTooltip": true,
  "summary": "",
  "color": "primary"
},
	argTypes: {
		type: { control: "select", options: ["bar", "line", "area"] },
		size: { control: "select", options: ["sm", "md", "lg"] },
		state: { control: "select", options: ["default", "loading", "empty"] },
		title: { control: "text" },
		subtitle: { control: "text" },
		data: { control: "object" },
		labels: { control: "object" },
		yAxisLabel: { control: "text" },
		showTooltip: { control: "boolean" },
		summary: { control: "text" },
		color: { control: "select", options: ["primary", "secondary", "success", "warning", "danger"] }
	},
};

export default meta;
type Story = StoryObj<ChartComponent>;

export const Default: Story = {};

export const Line: Story = {
	args: {
		  "type": "line"
		},
};

export const Area: Story = {
	args: {
		  "type": "area",
		  "color": "success"
		},
};

export const Loading: Story = {
	args: {
		  "state": "loading"
		},
};

export const Empty: Story = {
	args: {
		  "state": "empty"
		},
};
