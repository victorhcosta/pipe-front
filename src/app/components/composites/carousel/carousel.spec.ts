import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { CarouselComponent } from "./carousel.component";

describe("CarouselComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(CarouselComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the first slide title when rendered", async () => {
		const { container } = await setup({"slides": [{"title": "Primeiro", "description": "Desc"}]});
		expect(container.textContent).toContain("Primeiro");
	});
	it("should show the position label when showPositionLabel is true", async () => {
		const { container } = await setup({"showPositionLabel": true, "slides": [{"title": "A"}, {"title": "B"}]});
		expect(container.textContent).toContain("1 of 2");
	});
});
