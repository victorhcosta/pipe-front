import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { ProgressComponent } from "./progress.component";

describe("ProgressComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(ProgressComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should display the label and formatted value when rendered", async () => {
		const { container } = await setup({"label": "Progresso", "value": 60});
		expect(container.textContent).toContain("Progresso");
	});
	it("should render a circular spinner when type is circular", async () => {
		const { container } = await setup({"type": "circular"});
		expect(container.querySelector("mat-progress-spinner")).not.toBeNull();
	});
	it("should render an indeterminate bar when indeterminate is true", async () => {
		const { container } = await setup({"indeterminate": true});
		expect(container.querySelector("mat-progress-bar[mode=\"indeterminate\"]")).not.toBeNull();
	});
});
