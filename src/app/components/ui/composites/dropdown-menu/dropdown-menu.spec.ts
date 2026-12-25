import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { DropdownMenuComponent } from "./dropdown-menu.component";

describe("DropdownMenuComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(DropdownMenuComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the trigger label when rendered", async () => {
		const { container } = await setup({"triggerLabel": "Ações"});
		expect(container.textContent).toContain("Ações");
	});
	it("should render a menu panel when rendered", async () => {
		const { container } = await setup({});
		expect(container.querySelector("mat-menu")).not.toBeNull();
	});
});
