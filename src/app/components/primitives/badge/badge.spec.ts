import { signal } from "@angular/core";

import { render, screen } from "@testing-library/angular";
import userEvent from "@testing-library/user-event";

import {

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

	BadgeComponent,
	type BadgeAppearance,
	type BadgeSize,
	type BadgeType,
} from "./badge.component";

describe("BadgeComponent", () => {
	async function setup(
		props: {
			type?: BadgeType;
			appearance?: BadgeAppearance;
			size?: BadgeSize;
			dot?: boolean;
			icon?: string;
			dismissible?: boolean;
			children?: string;
			element?: "span" | "a" | "button";
			href?: string;
			disabled?: boolean;
			onDismiss?: () => void;
		} = {},
	) {
		return render(BadgeComponent, {
			componentProperties: {
				type: signal(props.type ?? "default"),
				appearance: signal(props.appearance ?? "soft"),
				size: signal(props.size ?? "default"),
				dot: signal(props.dot ?? false),
				icon: signal(props.icon ?? ""),
				dismissible: signal(props.dismissible ?? false),
				children: signal(props.children ?? "Ativa"),
				element: signal(props.element ?? "span"),
				href: signal(props.href ?? ""),
				disabled: signal(props.disabled ?? false),
				onDismiss: { emit: props.onDismiss ?? (() => {}) },
			} as never,
		});
	}

	it("should render a static span with the badge text when no props are provided", async () => {
		const { container } = await setup();

		const root = container.querySelector("span");
		expect(root).toHaveTextContent("Ativa");
		expect(root?.className).toContain("rounded-full");
		expect(screen.queryByRole("button")).not.toBeInTheDocument();
	});

	it("should render a decorative dot when dot is true", async () => {
		const { container } = await setup({ dot: true });

		const dot = container.querySelector('span[aria-hidden="true"]');
		expect(dot).toBeInTheDocument();
		expect(dot?.className).toContain("size-1.5");
	});

	it("should render an accessible dismiss control and emit when clicked", async () => {
		const user = userEvent.setup();
		const onDismiss = vi.fn();
		await setup({
			children: "Product Design",
			dismissible: true,
			onDismiss,
		});

		await user.click(
			screen.getByRole("button", { name: "Remover Product Design" }),
		);

		expect(onDismiss).toHaveBeenCalledTimes(1);
	});

	it("should render an anchor with href when as is a", async () => {
		await setup({ element: "a", href: "/vagas", children: "Vagas" });

		const link = screen.getByRole("link", { name: "Vagas" });
		expect(link).toHaveAttribute("href", "/vagas");
	});

	it("should render a button when as is button", async () => {
		await setup({ element: "button", children: "Filtrar" });

		expect(
			screen.getByRole("button", { name: "Filtrar" }),
		).toBeInTheDocument();
	});

	it("should disable the interactive button when disabled is true", async () => {
		await setup({
			element: "button",
			children: "Filtrar",
			disabled: true,
		});

		expect(screen.getByRole("button", { name: "Filtrar" })).toBeDisabled();
	});

	it("should render a decorative icon when icon is provided", async () => {
		const { container } = await setup({ icon: "check", children: "Feito" });

		const icon = container.querySelector("svg");
		expect(icon).toHaveAttribute("aria-hidden", "true");
	});

	it("should apply solid danger color classes when type is danger and appearance is solid", async () => {
		const { container } = await setup({
			type: "danger",
			appearance: "solid",
			size: "sm",
		});

		const root = container.querySelector("span");
		expect(root?.className).toContain("bg-danger");
		expect(root?.className).toContain("text-white");
		expect(root?.className).toContain("text-[11px]");
	});
});
