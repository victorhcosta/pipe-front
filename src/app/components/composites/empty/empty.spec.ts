import { signal } from "@angular/core";

import { render, screen } from "@testing-library/angular";
import userEvent from "@testing-library/user-event";

import { EmptyComponent, type EmptySize } from "./empty.component";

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


describe("EmptyComponent", () => {
	async function setup(
		props: {
			size?: EmptySize;
			state?: "default" | "with-action" | "with-secondary-action" | "compact";
			illustration?: string;
			title?: string;
			description?: string;
			primaryAction?: { label: string; onClick?: () => void } | null;
			secondaryAction?: { label: string; onClick?: () => void } | null;
			headingLevel?: 2 | 3;
			onAction?: (event: string) => void;
		} = {},
	) {
		return render(EmptyComponent, {
			componentProperties: {
				size: signal(props.size ?? "md"),
				state: signal(props.state ?? "default"),
				illustration: signal(props.illustration ?? "inbox"),
				title: signal(props.title ?? "Nenhuma candidatura"),
				description: signal(
					props.description ?? "Quando você salvar uma vaga, ela aparecerá aqui.",
				),
				primaryAction: signal(props.primaryAction ?? null),
				secondaryAction: signal(props.secondaryAction ?? null),
				headingLevel: signal(props.headingLevel ?? 2),
				onAction: { emit: props.onAction ?? (() => {}) },
			} as never,
		});
	}

	it("should render the title as a heading when rendering the default state", async () => {
		await setup({ title: "Nenhuma candidatura" });

		expect(
			screen.getByRole("heading", { level: 2, name: "Nenhuma candidatura" }),
		).toBeInTheDocument();
	});

	it("should render an h3 heading when headingLevel is 3", async () => {
		await setup({ title: "Seção vazia", headingLevel: 3 });

		expect(
			screen.getByRole("heading", { level: 3, name: "Seção vazia" }),
		).toBeInTheDocument();
	});

	it("should render the description when description is provided", async () => {
		await setup({ description: "Descrição de apoio" });

		expect(screen.getByText("Descrição de apoio")).toBeInTheDocument();
	});

	it("should mark the illustration as decorative when illustration is shown", async () => {
		const { container } = await setup({ state: "default" });

		const illustration = container.querySelector('[aria-hidden="true"]');
		expect(illustration).toBeInTheDocument();
	});

	it("shouldn't render the illustration when state is compact", async () => {
		const { container } = await setup({ state: "compact" });

		expect(container.querySelector('[aria-hidden="true"]')).not.toBeInTheDocument();
	});

	it("should render a primary button when primaryAction is provided", async () => {
		await setup({
			state: "with-action",
			primaryAction: { label: "Explorar vagas" },
		});

		expect(screen.getByRole("button", { name: "Explorar vagas" })).toBeInTheDocument();
	});

	it("should call primaryAction onClick and emit action when the primary button is clicked", async () => {
		const user = userEvent.setup();
		const onClick = vi.fn();
		const onAction = vi.fn();
		await setup({
			primaryAction: { label: "Explorar vagas", onClick },
			onAction,
		});

		await user.click(screen.getByRole("button", { name: "Explorar vagas" }));

		expect(onClick).toHaveBeenCalledTimes(1);
		expect(onAction).toHaveBeenCalledWith("primary");
	});

	it("should render the secondary button when both actions are provided", async () => {
		await setup({
			state: "with-secondary-action",
			primaryAction: { label: "Criar filtro" },
			secondaryAction: { label: "Busca rápida" },
		});

		expect(screen.getByRole("button", { name: "Criar filtro" })).toBeInTheDocument();
		expect(screen.getByRole("button", { name: "Busca rápida" })).toBeInTheDocument();
	});

	it("shouldn't render the secondary button when primaryAction is null", async () => {
		await setup({ secondaryAction: { label: "Busca rápida" } });

		expect(
			screen.queryByRole("button", { name: "Busca rápida" }),
		).not.toBeInTheDocument();
	});
});
