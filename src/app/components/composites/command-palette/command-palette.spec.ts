import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { CommandPaletteComponent } from "./command-palette.component";

describe("CommandPaletteComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(CommandPaletteComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the command items when open", async () => {
		const { container } = await setup({"open": true, "groups": [{"label": "Ações", "items": [{"key": "a", "label": "Nova meta"}]}]});
		expect(container.textContent).toContain("Nova meta");
	});
	it("should render the empty message when query matches nothing", async () => {
		const { container } = await setup({"open": true, "query": "xyz", "groups": [{"label": "Ações", "items": [{"key": "a", "label": "Nova meta"}]}]});
		expect(container.textContent).toContain("No results");
	});
});
