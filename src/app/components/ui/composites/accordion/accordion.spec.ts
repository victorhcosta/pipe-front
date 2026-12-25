import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { AccordionComponent } from "./accordion.component";

describe("AccordionComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(AccordionComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the accordion title when rendered", async () => {
		const { container } = await setup({"items": [{"id": "q1", "title": "Pergunta", "content": "Resposta"}]});
		expect(container.textContent).toContain("Pergunta");
	});
	it("should expand the default open item when defaultOpen is provided", async () => {
		const { container } = await setup({"items": [{"id": "q1", "title": "Pergunta", "content": "Resposta"}], "defaultOpen": ["q1"]});
		expect(container.textContent).toContain("Resposta");
	});
});
