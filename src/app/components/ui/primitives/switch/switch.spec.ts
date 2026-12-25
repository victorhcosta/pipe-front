import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { SwitchComponent } from "./switch.component";

describe("SwitchComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(SwitchComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the switch label when rendered", async () => {
		const { container } = await setup({"label": "Notificações"});
		expect(container.textContent).toContain("Notificações");
	});
	it("should render the switch checked when checked is true", async () => {
		const { container } = await setup({"checked": true, "label": "Notificações"});
		expect(container.querySelector("button[aria-checked=\"true\"]")).not.toBeNull();
	});
	it("should render the error message when error is provided", async () => {
		const { container } = await setup({"error": "Obrigatório continuar"});
		expect(container.textContent).toContain("Obrigatório continuar");
	});
});
