import { signal } from "@angular/core";

import { render, screen } from "@testing-library/angular";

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

	KbdComponent,
	type KbdAppearance,
	type KbdSize,
	type KbdType,
} from "./kbd.component";

describe("KbdComponent", () => {
	async function setup(
		props: {
			type?: KbdType;
			appearance?: KbdAppearance;
			size?: KbdSize;
			children?: string;
			icon?: string;
			separator?: string;
			pressed?: boolean;
			disabled?: boolean;
			element?: "kbd" | "span";
		} = {},
	) {
		return render(KbdComponent, {
			componentProperties: {
				type: signal(props.type ?? "key"),
				appearance: signal(props.appearance ?? "caps"),
				size: signal(props.size ?? "default"),
				children: signal(props.children ?? "K"),
				icon: signal(props.icon ?? ""),
				separator: signal(props.separator ?? "+"),
				pressed: signal(props.pressed ?? false),
				disabled: signal(props.disabled ?? false),
				element: signal(props.element ?? "kbd"),
			} as never,
		});
	}

	it("should render a semantic kbd keycap with the default appearance when no props are provided", async () => {
		await setup();

		const kbd = screen.getByText("K").closest("kbd");
		expect(kbd).toBeInTheDocument();
		expect(kbd?.className).toContain("border-border");
		expect(kbd?.className).toContain("bg-surface");
		expect(kbd?.className).toContain("shadow-sm");
	});

	it("should split keys and join them with the separator when type is combo", async () => {
		const { container } = await setup({
			type: "combo",
			children: "Cmd + Shift + P",
		});

		const root = container.querySelector("kbd");
		expect(root).toHaveAttribute("aria-label", "Command Shift P");
		expect(screen.getByText("Cmd")).toBeInTheDocument();
		expect(screen.getByText("Shift")).toBeInTheDocument();
		expect(screen.getByText("P")).toBeInTheDocument();
		expect(
			container.querySelectorAll('span[aria-hidden="true"]').length,
		).toBe(2);
	});

	it("should use the custom separator when separator is provided in a combo", async () => {
		await setup({
			type: "combo",
			children: "Cmd,K",
			separator: ",",
		});

		expect(screen.getByText(",")).toBeInTheDocument();
	});

	it("should give an icon-only keycap an accessible name when icon is provided", async () => {
		const { container } = await setup({ icon: "command", children: "" });

		const root = container.querySelector("kbd");
		expect(root).toHaveAttribute("aria-label", "Command");
		expect(root).toHaveTextContent("⌘");
	});

	it("should render a span when as is span", async () => {
		const { container } = await setup({ element: "span", children: "K" });

		expect(container.querySelector("kbd")).toBeNull();
		expect(screen.getByText("K").closest("span")).toBeInTheDocument();
	});

	it("should remove the shadow and use a muted fill when pressed is true", async () => {
		await setup({ pressed: true });

		const kbd = screen.getByText("K").closest("kbd");
		expect(kbd?.className).toContain("shadow-none");
		expect(kbd?.className).toContain("bg-disabled-surface");
	});

	it("should mark the keycap as disabled and muted when disabled is true", async () => {
		await setup({ disabled: true });

		const kbd = screen.getByText("K").closest("kbd");
		expect(kbd).toHaveAttribute("aria-disabled", "true");
		expect(kbd?.className).toContain("text-neutral-400");
		expect(kbd?.className).toContain("shadow-none");
	});

	it("should apply flat appearance and lg size classes when configured", async () => {
		await setup({ appearance: "flat", size: "lg" });

		const kbd = screen.getByText("K").closest("kbd");
		expect(kbd?.className).toContain("bg-disabled-surface");
		expect(kbd?.className).toContain("border-transparent");
		expect(kbd?.className).toContain("text-sm");
	});
});
