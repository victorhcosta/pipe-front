import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { CalendarComponent } from "./calendar.component";

describe("CalendarComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(CalendarComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render a calendar when rendered", async () => {
		const { container } = await setup({});
		expect(container.querySelector("mat-calendar")).not.toBeNull();
	});
	it("should apply compact padding when size is compact", async () => {
		const { container } = await setup({"size": "compact"});
		expect(container.querySelector(".p-2")).not.toBeNull();
	});
});
