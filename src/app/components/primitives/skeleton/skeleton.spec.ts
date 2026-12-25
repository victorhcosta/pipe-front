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

	SkeletonComponent,
	type SkeletonAnimation,
	type SkeletonSize,
	type SkeletonType,
} from "./skeleton.component";

describe("SkeletonComponent", () => {
	async function setup(
		props: {
			type?: SkeletonType;
			animation?: SkeletonAnimation;
			width?: number | "fill_container";
			height?: number | "variable" | null;
			radius?: string;
			lines?: number;
			ariaLabel?: string;
			size?: SkeletonSize;
			element?: "div" | "span";
		} = {},
	) {
		return render(SkeletonComponent, {
			componentProperties: {
				type: signal(props.type ?? "text"),
				animation: signal(props.animation ?? "shimmer"),
				width: signal(props.width ?? "fill_container"),
				height: signal(props.height ?? null),
				radius: signal(props.radius ?? "radius-sm"),
				lines: signal(props.lines ?? 0),
				ariaLabel: signal(props.ariaLabel ?? "Loading"),
				size: signal(props.size ?? "default"),
				element: signal(props.element ?? "div"),
			} as never,
		});
	}

	it("should render a decorative shimmer shape and a status region when no props are provided", async () => {
		const { container } = await setup();

		const shape = container.querySelector('div[aria-hidden="true"]');
		expect(shape).toBeInTheDocument();
		expect(shape?.className).toContain("bg-neutral-200");
		expect(shape?.className).toContain("rounded-sm");
		expect(shape?.className).toContain("w-full");
		expect(shape?.className).toContain("skeleton-shimmer");
		expect(screen.getByRole("status")).toHaveTextContent("Loading");
	});

	it("should render a 48px rounded-full circle when type is circle with default size", async () => {
		const { container } = await setup({ type: "circle" });

		const shape = container.querySelector('div[aria-hidden="true"]');
		expect(shape?.className).toContain("rounded-full");
		expect(shape?.getAttribute("style")).toContain("48px");
	});

	it("should use the provided height and radius token when type is rect", async () => {
		const { container } = await setup({
			type: "rect",
			height: 96,
			radius: "radius-md",
		});

		const shape = container.querySelector('div[aria-hidden="true"]');
		expect(shape?.className).toContain("rounded-md");
		expect(shape?.getAttribute("style")).toContain("96px");
	});

	it("should use pulse animation classes when animation is pulse", async () => {
		const { container } = await setup({ animation: "pulse" });

		const shape = container.querySelector('div[aria-hidden="true"]');
		expect(shape?.className).toContain("animate-pulse");
		expect(shape?.className).toContain("motion-reduce:animate-none");
		expect(shape?.className).not.toContain("skeleton-shimmer");
	});

	it("shouldn't apply any animation classes when animation is none", async () => {
		const { container } = await setup({ animation: "none" });

		const shape = container.querySelector('div[aria-hidden="true"]');
		expect(shape?.className).not.toContain("animate-");
	});

	it("should render a stack of lines with varied widths when lines is greater than one", async () => {
		const { container } = await setup({ lines: 3 });

		const shapes = container.querySelectorAll('[aria-hidden="true"]');
		expect(shapes).toHaveLength(3);
		expect(shapes[0].getAttribute("style")).toContain("100%");
		expect(shapes[1].getAttribute("style")).toContain("85%");
		expect(shapes[2].getAttribute("style")).toContain("65%");
	});

	it("should render a custom status text when ariaLabel is provided", async () => {
		await setup({ ariaLabel: "Carregando vagas" });

		expect(screen.getByRole("status")).toHaveTextContent("Carregando vagas");
	});

	it("shouldn't render a status region when ariaLabel is empty", async () => {
		await setup({ ariaLabel: "" });

		expect(screen.queryByRole("status")).not.toBeInTheDocument();
	});

	it("should render a span when as is span", async () => {
		const { container } = await setup({ element: "span" });

		expect(container.querySelector('div[aria-hidden="true"]')).toBeNull();
		expect(
			container.querySelector('span[aria-hidden="true"]'),
		).toBeInTheDocument();
	});

	it("should apply a numeric width when width is a number", async () => {
		const { container } = await setup({ width: 120 });

		const shape = container.querySelector('div[aria-hidden="true"]');
		expect(shape?.getAttribute("style")).toContain("120px");
		expect(shape?.className).not.toContain("w-full");
	});
});
