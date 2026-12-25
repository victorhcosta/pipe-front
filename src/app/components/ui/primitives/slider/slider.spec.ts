import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { SliderComponent } from "./slider.component";

describe("SliderComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(SliderComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the slider label when rendered", async () => {
		const { container } = await setup({"label": "Esforço"});
		expect(container.textContent).toContain("Esforço");
	});
	it("should render a range slider when type is range", async () => {
		const { container } = await setup({"type": "range"});
		expect(container.querySelector("input[matSliderStartThumb]")).not.toBeNull();
	});
});
