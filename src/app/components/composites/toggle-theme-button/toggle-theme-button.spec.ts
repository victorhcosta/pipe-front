import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { ToggleThemeButtonComponent } from "./toggle-theme-button.component";

describe("ToggleThemeButtonComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(ToggleThemeButtonComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the accessible name as aria-label when rendered", async () => {
		const { container } = await setup({"accessibleName": "Mudar para escuro"});
		expect(container.querySelector("button[aria-label=\"Mudar para escuro\"]")).not.toBeNull();
	});
	it("should render the segmented group when type is segmented", async () => {
		const { container } = await setup({"type": "segmented"});
		expect(container.querySelector("[role=\"radiogroup\"]")).not.toBeNull();
	});
});
