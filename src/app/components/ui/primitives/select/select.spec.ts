import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { SelectComponent } from "./select.component";

describe("SelectComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(SelectComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the select label when rendered", async () => {
		const { container } = await setup({"label": "Escolha"});
		expect(container.textContent).toContain("Escolha");
	});
	it("should render the error message when error is provided", async () => {
		const { container } = await setup({"error": "Campo obrigatório"});
		expect(container.textContent).toContain("Campo obrigatório");
	});
});
