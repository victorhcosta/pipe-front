import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { CardComponent } from "./card.component";

describe("CardComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(CardComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the card title when rendered", async () => {
		const { container } = await setup({"title": "Cartão de perfil"});
		expect(container.textContent).toContain("Cartão de perfil");
	});
	it("should render selected state when selected is true", async () => {
		const { container } = await setup({"selected": true});
		expect(container.querySelector("[aria-current=\"true\"]")).not.toBeNull();
	});
});
