import type { Meta, StoryObj } from "@storybook/angular-vite";

import { CalendarComponent } from "./calendar.component";

const meta: Meta<CalendarComponent> = {
	title: "Components/Composites/Calendar",
	component: CalendarComponent,
	tags: ["autodocs"],
	args: {
  "selectionMode": "single",
  "value": null,
  "defaultValue": null,
  "month": null,
  "weekStartsOn": 0,
  "minDate": null,
  "maxDate": null,
  "showOutsideDays": true,
  "size": "default"
},
	argTypes: {
		selectionMode: { control: "select", options: ["single", "range"] },
		value: { control: "object" },
		defaultValue: { control: "object" },
		month: { control: "object" },
		weekStartsOn: { control: "number" },
		minDate: { control: "object" },
		maxDate: { control: "object" },
		showOutsideDays: { control: "boolean" },
		size: { control: "select", options: ["default", "compact"] },
		onChange: { action: "onChange" }
	},
};

export default meta;
type Story = StoryObj<CalendarComponent>;

export const Default: Story = {};

export const Compact: Story = {
	args: {
		  "size": "compact"
		},
};

export const Range: Story = {
	args: {
		  "selectionMode": "range"
		},
};
