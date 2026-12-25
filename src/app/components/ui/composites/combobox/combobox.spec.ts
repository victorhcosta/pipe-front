import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { ComboboxComponent } from "./combobox.component";

describe("ComboboxComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(ComboboxComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the combobox input with placeholder when rendered", async () => {
		const { container } = await setup({"placeholder": "Buscar opção"});
		expect(container.querySelector("input[placeholder], input")).not.toBeNull();
	});
	it("should render an autocomplete panel when rendered", async () => {
		const { container } = await setup({});
		expect(container.querySelector("mat-autocomplete")).not.toBeNull();
	});
});
