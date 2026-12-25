import { signal } from "@angular/core";

import { render } from "@testing-library/angular";

import { FormComponent } from "./form.component";

describe("FormComponent", () => {
	async function setup(props: Record<string, unknown> = {}) {
		return render(FormComponent, {
			componentProperties: Object.fromEntries(
				Object.entries(props).map(([key, value]) => [key, signal(value)]),
			) as never,
		});
	}

	it("should render the form title when rendered", async () => {
		const { container } = await setup({"title": "Editar perfil"});
		expect(container.textContent).toContain("Editar perfil");
	});
	it("should render the error message when error is provided", async () => {
		const { container } = await setup({"error": "Campos inválidos"});
		expect(container.textContent).toContain("Campos inválidos");
	});
	it("should render a form element when rendered", async () => {
		const { container } = await setup({});
		expect(container.querySelector("form")).not.toBeNull();
	});
});
