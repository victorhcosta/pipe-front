import { signal } from "@angular/core";

import { render, screen } from "@testing-library/angular";

import { LabelComponent, type LabelSize } from "./label.component";

import { expect } from "vitest";
import {
  toBeInTheDocument,
  toBeChecked,
  toBeDisabled,
  toHaveAttribute,
  toBeVisible,
  toBeEnabled,
  toContainHTML,
  toHaveClass,
  toHaveTextContent,
  toContainElement,
} from "./test-matchers";

expect.extend({
  toBeInTheDocument,
  toBeChecked,
  toBeDisabled,
  toHaveAttribute,
  toBeVisible,
  toBeEnabled,
  toContainHTML,
  toHaveClass,
  toHaveTextContent,
  toContainElement,
});


describe("LabelComponent", () => {
	async function setup(
		props: {
			htmlFor?: string;
			required?: boolean;
			optional?: boolean;
			withInfo?: boolean;
			size?: LabelSize;
			children?: string;
			disabled?: boolean;
			element?: "label" | "span";
		} = {},
	) {
		return render(LabelComponent, {
			componentProperties: {
				htmlFor: signal(props.htmlFor ?? ""),
				required: signal(props.required ?? false),
				optional: signal(props.optional ?? false),
				withInfo: signal(props.withInfo ?? false),
				size: signal(props.size ?? "default"),
				children: signal(props.children ?? "Email"),
				disabled: signal(props.disabled ?? false),
				element: signal(props.element ?? "label"),
			} as never,
		});
	}

	it("should render a native label with text and no markers when no props are provided", async () => {
		await setup();

		const label = screen.getByText("Email").closest("label");
		expect(label).toBeInTheDocument();
		expect(label?.className).toContain("text-foreground");
		expect(screen.queryByText("*")).not.toBeInTheDocument();
		expect(screen.queryByText("(opcional)")).not.toBeInTheDocument();
	});

	it("should associate the label with a control when htmlFor matches its id", async () => {
		await setup({ htmlFor: "email", children: "Email" });
		const input = document.createElement("input");
		input.id = "email";
		document.body.appendChild(input);

		try {
			const label = screen.getByText("Email").closest("label");
			expect(label).toHaveAttribute("for", "email");
			expect(screen.getByLabelText("Email")).toBe(input);
		} finally {
			input.remove();
		}
	});

	it("should render a decorative required asterisk when required is true", async () => {
		await setup({ required: true, children: "Senha" });

		const asterisk = screen.getByText("*");
		expect(asterisk).toHaveAttribute("aria-hidden", "true");
		expect(asterisk.className).toContain("text-danger");
	});

	it("should render the optional hint when optional is true", async () => {
		await setup({ optional: true, children: "Telefone" });

		expect(screen.getByText("(opcional)")).toBeInTheDocument();
	});

	it("should render an accessible info icon when withInfo is true", async () => {
		await setup({ withInfo: true, children: "CPF" });

		expect(
			screen.getByRole("img", { name: "Mais informações: CPF" }),
		).toBeInTheDocument();
	});

	it("should apply muted classes to the label and markers when disabled is true", async () => {
		await setup({ disabled: true, required: true, children: "Empresa" });

		const label = screen.getByText("Empresa").closest("label");
		expect(label?.className).toContain("text-neutral-500");
		expect(screen.getByText("*").className).toContain("text-neutral-400");
	});

	it("should render a span without a for attribute when as is span", async () => {
		const { container } = await setup({
			element: "span",
			htmlFor: "email",
			children: "Email",
		});

		expect(container.querySelector("label")).toBeNull();
		const span = screen.getByText("Email").closest("span");
		expect(span).not.toHaveAttribute("for");
	});

	it("should apply the sm text size when size is sm", async () => {
		await setup({ size: "sm" });

		const label = screen.getByText("Email").closest("label");
		expect(label?.className).toContain("text-[13px]");
	});
});
