import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { ResizableContainerComponent } from "./resizable-container.component";

describe("ResizableContainerComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(ResizableContainerComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render a separator when rendered", async () => {
		const { container } = await setup({});
		expect(container.querySelector("[role=\"separator\"]")).not.toBeNull();
	});
	it("should render vertical orientation when direction is vertical", async () => {
		const { container } = await setup({"direction": "vertical"});
		expect(container.querySelector("[aria-orientation=\"horizontal\"]")).not.toBeNull();
	});
});
