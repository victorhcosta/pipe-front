import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { StepsComponent } from "./steps.component";

describe("StepsComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(StepsComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the step labels when rendered", async () => {
		const { container } = await setup({"steps": [{"id": "1", "label": "Perfil", "state": "current"}]});
		expect(container.textContent).toContain("Perfil");
	});
	it("should render the current step with aria-current when state is current", async () => {
		const { container } = await setup({"steps": [{"id": "1", "label": "Perfil", "state": "current"}]});
		expect(container.querySelector("[aria-current=\"step\"]")).not.toBeNull();
	});
});
