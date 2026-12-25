import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { TourComponent } from "./tour.component";

describe("TourComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(TourComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the current step title when open", async () => {
		const { container } = await setup({"open": true, "steps": [{"target": "#a", "title": "Boas-vindas", "body": "Texto"}]});
		expect(container.textContent).toContain("Boas-vindas");
	});
	it("should render the finish label when on the last step", async () => {
		const { container } = await setup({"open": true, "currentStep": 1, "steps": [{"target": "#a", "title": "A", "body": "A"}, {"target": "#b", "title": "B", "body": "B"}]});
		expect(container.textContent).toContain("Concluir");
	});
});
