import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { ToggleComponent } from "./toggle.component";

describe("ToggleComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(ToggleComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the toggle label when rendered", async () => {
		const { container } = await setup({"label": "Salvo"});
		expect(container.textContent).toContain("Salvo");
	});
	it("should render pressed state when pressed is true", async () => {
		const { container } = await setup({"pressed": true, "label": "Salvo"});
		expect(container.querySelector("button[aria-pressed=\"true\"]")).not.toBeNull();
	});
});
