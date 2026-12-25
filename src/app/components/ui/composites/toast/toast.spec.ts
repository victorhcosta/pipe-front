import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { ToastComponent } from "./toast.component";

describe("ToastComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(ToastComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the toast title when rendered", async () => {
		const { container } = await setup({"title": "Application sent"});
		expect(container.textContent).toContain("Application sent");
	});
	it("should render the toast description when layout includes description", async () => {
		const { container } = await setup({"layout": "title + description", "description": "Detalhes"});
		expect(container.textContent).toContain("Detalhes");
	});
	it("should render a status role when rendered", async () => {
		const { container } = await setup({});
		expect(container.querySelector("[role=\"status\"]")).not.toBeNull();
	});
});
