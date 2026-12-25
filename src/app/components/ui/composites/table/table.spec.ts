import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { TableComponent } from "./table.component";

describe("TableComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(TableComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render table rows when rows are provided", async () => {
		const { container } = await setup({"columns": [{"key": "name", "label": "Name"}], "rows": [{"name": "Ana"}]});
		expect(container.textContent).toContain("Ana");
	});
	it("should render the empty state when rows are empty", async () => {
		const { container } = await setup({"rows": [], "emptyState": "Nenhum resultado"});
		expect(container.textContent).toContain("Nenhum resultado");
	});
	it("should render loading skeletons when loading is true", async () => {
		const { container } = await setup({"loading": true});
		expect(container.querySelector("[aria-busy=\"true\"]")).not.toBeNull();
	});
});
