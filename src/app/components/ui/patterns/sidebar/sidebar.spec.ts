import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { SidebarComponent } from "./sidebar.component";

describe("SidebarComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(SidebarComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the navigation label when rendered", async () => {
		const { container } = await setup({"sections": [{"id": "home", "label": "Início", "icon": "⌂"}]});
		expect(container.textContent).toContain("Início");
	});
	it("should render aria-current on the active section when activeSection is set", async () => {
		const { container } = await setup({"activeSection": "metas", "sections": [{"id": "metas", "label": "Metas", "icon": "◈"}]});
		expect(container.querySelector("[aria-current=\"page\"]")).not.toBeNull();
	});
	it("should render a sidenav container when rendered", async () => {
		const { container } = await setup({});
		expect(container.querySelector("mat-sidenav-container")).not.toBeNull();
	});
});
