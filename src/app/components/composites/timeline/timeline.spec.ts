import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { TimelineComponent } from "./timeline.component";

describe("TimelineComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(TimelineComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the timeline item title when rendered", async () => {
		const { container } = await setup({"items": [{"title": "Entrevista", "state": "active"}]});
		expect(container.textContent).toContain("Entrevista");
	});
	it("should render the active item with aria-current when rendered", async () => {
		const { container } = await setup({"items": [{"title": "Entrevista", "state": "active"}]});
		expect(container.querySelector("[aria-current=\"step\"]")).not.toBeNull();
	});
});
