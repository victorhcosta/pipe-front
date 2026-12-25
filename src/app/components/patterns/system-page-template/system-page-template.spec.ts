import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { SystemPageTemplateComponent } from "./system-page-template.component";

describe("SystemPageTemplateComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(SystemPageTemplateComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the 404 numeral when code is 404", async () => {
		const { container } = await setup({"code": 404});
		expect(container.textContent).toContain("404");
	});
	it("should render the 500 numeral when code is 500", async () => {
		const { container } = await setup({"code": 500, "statusCode": 500});
		expect(container.textContent).toContain("500");
	});
	it("should render a main landmark when rendered", async () => {
		const { container } = await setup({});
		expect(container.querySelector("main")).not.toBeNull();
	});
});
