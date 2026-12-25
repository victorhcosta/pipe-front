import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { ToolbarComponent } from "./toolbar.component";

describe("ToolbarComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(ToolbarComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the toolbar title when rendered", async () => {
		const { container } = await setup({"title": "Candidaturas"});
		expect(container.textContent).toContain("Candidaturas");
	});
	it("should render a filter button when filters are provided", async () => {
		const { container } = await setup({"filters": [{"label": "Todas", "value": "all"}]});
		expect(container.textContent).toContain("Todas");
	});
	it("should render a toolbar when rendered", async () => {
		const { container } = await setup({});
		expect(container.querySelector("mat-toolbar")).not.toBeNull();
	});
});
