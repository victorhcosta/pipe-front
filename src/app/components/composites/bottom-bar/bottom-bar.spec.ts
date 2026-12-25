import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { BottomBarComponent } from "./bottom-bar.component";

describe("BottomBarComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(BottomBarComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the navigation items when rendered", async () => {
		const { container } = await setup({"items": [{"label": "Início", "icon": "⌂"}]});
		expect(container.textContent).toContain("Início");
	});
	it("should render the active item with aria-current when activeIndex is set", async () => {
		const { container } = await setup({"activeIndex": 1, "items": [{"label": "Início", "icon": "⌂"}, {"label": "Metas", "icon": "◈"}]});
		expect(container.querySelector("[aria-current=\"page\"]")).not.toBeNull();
	});
});
