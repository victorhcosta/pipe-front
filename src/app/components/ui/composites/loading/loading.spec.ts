import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { LoadingComponent } from "./loading.component";

describe("LoadingComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(LoadingComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the loading label when rendered", async () => {
		const { container } = await setup({"type": "inline", "label": "Carregando dados"});
		expect(container.textContent).toContain("Carregando dados");
	});
	it("should render a progress bar when progress is provided", async () => {
		const { container } = await setup({"type": "inline", "progress": 50});
		expect(container.querySelector("mat-progress-bar")).not.toBeNull();
	});
});
