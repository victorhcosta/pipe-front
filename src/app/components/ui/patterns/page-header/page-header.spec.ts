import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { PageHeaderComponent } from "./page-header.component";

describe("PageHeaderComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(PageHeaderComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the brand name when type is public", async () => {
		const { container } = await setup({"type": "public"});
		expect(container.textContent).toContain("Guiar");
	});
	it("should render the app breadcrumb when type is app", async () => {
		const { container } = await setup({"type": "app", "breadcrumb": ["Inicio", "Metas"]});
		expect(container.textContent).toContain("Metas");
	});
	it("should render a toolbar when rendered", async () => {
		const { container } = await setup({});
		expect(container.querySelector("mat-toolbar")).not.toBeNull();
	});
});
