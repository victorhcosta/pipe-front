import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { RadioComponent } from "./radio.component";

describe("RadioComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(RadioComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the radio label when rendered", async () => {
		const { container } = await setup({"label": "Opção A"});
		expect(container.textContent).toContain("Opção A");
	});
	it("should render the radio checked when checked is true", async () => {
		const { container } = await setup({"checked": true, "label": "Opção A"});
		expect(container.querySelector("input:checked")).not.toBeNull();
	});
	it("should render the error message when error is provided", async () => {
		const { container } = await setup({"error": "Selecione uma opção"});
		expect(container.textContent).toContain("Selecione uma opção");
	});
});
