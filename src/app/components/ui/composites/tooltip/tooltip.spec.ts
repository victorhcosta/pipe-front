import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { TooltipComponent } from "./tooltip.component";

describe("TooltipComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(TooltipComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the tooltip label content when rendered", async () => {
		const { container } = await setup({"content": "Copiar"});
		expect(container.textContent).toContain("Copiar");
	});
	it("should render a button trigger when rendered", async () => {
		const { container } = await setup({});
		expect(container.querySelector("button")).not.toBeNull();
	});
});
