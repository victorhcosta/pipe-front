import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { PaginationComponent } from "./pagination.component";

describe("PaginationComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(PaginationComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the pagination summary when rendered", async () => {
		const { container } = await setup({"totalItems": 87});
		expect(container.textContent).toContain("1–10 of 87 results");
	});
	it("should render the paginator when rendered", async () => {
		const { container } = await setup({});
		expect(container.querySelector("mat-paginator")).not.toBeNull();
	});
});
