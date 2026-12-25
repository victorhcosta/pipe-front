import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { TabsComponent } from "./tabs.component";

describe("TabsComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(TabsComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the tab labels when rendered", async () => {
		const { container } = await setup({"tabs": [{"id": "a", "label": "Perfil", "panel": "Conteúdo"}]});
		expect(container.textContent).toContain("Perfil");
	});
	it("should render the active panel content when rendered", async () => {
		const { container } = await setup({"tabs": [{"id": "a", "label": "Perfil", "panel": "Conteúdo"}]});
		expect(container.textContent).toContain("Conteúdo");
	});
});
