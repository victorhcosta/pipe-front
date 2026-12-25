import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { BreadcrumbComponent } from "./breadcrumb.component";

describe("BreadcrumbComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(BreadcrumbComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the breadcrumb items when rendered", async () => {
		const { container } = await setup({"items": [{"label": "Início", "href": "/"}, {"label": "Vagas", "href": "/vagas"}]});
		expect(container.textContent).toContain("Início");
	});
	it("should render the current item with aria-current when rendered", async () => {
		const { container } = await setup({"items": [{"label": "Início", "href": "/"}, {"label": "Detalhe"}]});
		expect(container.querySelector("[aria-current=\"page\"]")).not.toBeNull();
	});
});
