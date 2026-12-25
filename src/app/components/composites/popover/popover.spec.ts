import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { PopoverComponent } from "./popover.component";

describe("PopoverComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(PopoverComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the trigger label when rendered", async () => {
		const { container } = await setup({"triggerLabel": "Abrir popover"});
		expect(container.textContent).toContain("Abrir popover");
	});
	it("should render the popover panel when open is true", async () => {
		const { container } = await setup({"open": true, "title": "Título"});
		expect(container.textContent).toContain("Título");
	});
});
