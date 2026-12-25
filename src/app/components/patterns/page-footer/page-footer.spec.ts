import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { PageFooterComponent } from "./page-footer.component";

describe("PageFooterComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(PageFooterComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the brand wordmark when type is full", async () => {
		const { container } = await setup({"type": "full", "brand": "text"});
		expect(container.textContent).toContain("Guiar");
	});
	it("should render the locale when provided", async () => {
		const { container } = await setup({"locale": "English (US)"});
		expect(container.textContent).toContain("English (US)");
	});
	it("should render a contentinfo landmark when rendered", async () => {
		const { container } = await setup({});
		expect(container.querySelector("footer")).not.toBeNull();
	});
});
