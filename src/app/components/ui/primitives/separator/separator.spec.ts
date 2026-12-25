import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { SeparatorComponent } from "./separator.component";

describe("SeparatorComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(SeparatorComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render a decorative separator when rendered", async () => {
		const { container } = await setup({});
		expect(container.querySelector("mat-divider")).not.toBeNull();
	});
	it("should render the label when type is labeled", async () => {
		const { container } = await setup({"type": "labeled", "label": "OU CONTINUE"});
		expect(container.textContent).toContain("OU CONTINUE");
	});
});
