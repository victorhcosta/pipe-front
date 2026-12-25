import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { BannerComponent } from "./banner.component";

describe("BannerComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(BannerComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the banner headline when rendered", async () => {
		const { container } = await setup({"headline": "Novidade"});
		expect(container.textContent).toContain("Novidade");
	});
	it("should render the secondary action when state is with-cta", async () => {
		const { container } = await setup({"state": "with-cta", "secondaryCtaLabel": "Saiba mais"});
		expect(container.textContent).toContain("Saiba mais");
	});
});
