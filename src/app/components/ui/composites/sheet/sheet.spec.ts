import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { SheetComponent } from "./sheet.component";

describe("SheetComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(SheetComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the sheet title when open", async () => {
		const { container } = await setup({"open": true, "title": "Filtros"});
		expect(container.textContent).toContain("Filtros");
	});
	it("shouldn't render the dialog when open is false", async () => {
		const { container } = await setup({"open": false});
		expect(container.querySelector("aside")).toBeNull();
	});
});
