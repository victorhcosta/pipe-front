import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { TextareaComponent } from "./textarea.component";

describe("TextareaComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(TextareaComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the textarea label when rendered", async () => {
		const { container } = await setup({"label": "Reflexão"});
		expect(container.textContent).toContain("Reflexão");
	});
	it("should render the error message when error is provided", async () => {
		const { container } = await setup({"error": "Texto muito curto"});
		expect(container.textContent).toContain("Texto muito curto");
	});
	it("should render a textarea element when rendered", async () => {
		const { container } = await setup({});
		expect(container.querySelector("textarea")).not.toBeNull();
	});
});
