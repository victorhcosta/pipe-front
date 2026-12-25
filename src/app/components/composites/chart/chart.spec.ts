import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { ChartComponent } from "./chart.component";

describe("ChartComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(ChartComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the chart title when rendered", async () => {
		const { container } = await setup({"title": "Aplicações"});
		expect(container.textContent).toContain("Aplicações");
	});
	it("should render the empty message when state is empty", async () => {
		const { container } = await setup({"state": "empty"});
		expect(container.textContent).toContain("Nenhum dado disponível");
	});
	it("should render the data values in an accessible table when rendered", async () => {
		const { container } = await setup({"title": "Teste", "data": [12, 18], "labels": ["A", "B"]});
		expect(container.textContent).toContain("A");
	});
});
