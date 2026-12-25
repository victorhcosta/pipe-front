import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { StateBlockComponent } from "./state-block.component";

describe("StateBlockComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(StateBlockComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the title when title is provided", async () => {
		const { container } = await setup({"title": "Nada por aqui"});
		expect(container.textContent).toContain("Nada por aqui");
	});
	it("should hide the action button when tone is loading", async () => {
		const { container } = await setup({"tone": "loading", "actionLabel": "Retry"});
		expect(container.querySelector("button")).toBeNull();
	});
});
