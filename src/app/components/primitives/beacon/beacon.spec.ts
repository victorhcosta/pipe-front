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

	BeaconComponent,
	type BeaconColor,
	type BeaconSize,
	type BeaconState,
} from "./beacon.component";

describe("BeaconComponent", () => {
	async function setup(
		props: {
			color?: BeaconColor;
			size?: BeaconSize;
			state?: BeaconState;
			pulseDuration?: number;
			label?: string;
			hidden?: boolean;
			offset?: number;
			decorative?: boolean;
		} = {},
	) {
		return render(BeaconComponent, {
			componentProperties: {
				color: signal(props.color ?? "brand"),
				size: signal(props.size ?? "md"),
				state: signal(props.state ?? "static"),
				pulseDuration: signal(props.pulseDuration ?? 1600),
				label: signal(props.label ?? ""),
				hidden: signal(props.hidden ?? false),
				offset: signal(props.offset ?? -4),
				decorative: signal(props.decorative ?? true),
			} as never,
		});
	}

	it("should render an aria-hidden brand dot with the default size when no props are provided", async () => {
		const { container } = await setup();

		const root = container.querySelector("span");
		expect(root).toBeInTheDocument();
		const dot = root?.querySelector("span.bg-primary");
		expect(dot).toBeInTheDocument();
		expect(dot?.className).toContain("size-2");
		expect(dot?.className).toContain("rounded-full");
	});

	it("should apply the offset transform when offset is provided", async () => {
		const { container } = await setup({ offset: -8 });

		const root = container.querySelector("span");
		expect(root?.getAttribute("style")).toContain("translate(-8px, -8px)");
	});

	it("shouldn't render anything when hidden is true", async () => {
		const { container } = await setup({ hidden: true });

		expect(container.querySelector("span")).toBeNull();
	});

	it("should apply the sm dot size and neutral color when size is sm and color is neutral", async () => {
		const { container } = await setup({ size: "sm", color: "neutral" });

		const dot = container.querySelector("span.bg-neutral-500");
		expect(dot).toBeInTheDocument();
		expect(dot?.className).toContain("size-1.5");
	});

	it("should render a static halo ring when state is halo", async () => {
		const { container } = await setup({ state: "halo" });

		const ring = container.querySelector('span.opacity-30');
		expect(ring?.className).toContain("size-4");
		expect(ring?.className).toContain("opacity-30");
		expect(ring?.className).not.toContain("animate-ping");
	});

	it("should render a pulsing ring with the configured duration when state is pulse", async () => {
		const { container } = await setup({ state: "pulse", pulseDuration: 2000 });

		const ring = container.querySelector('span.animate-ping');
		expect(ring?.className).toContain("animate-ping");
		expect(ring?.className).toContain("motion-reduce:hidden");
		expect(ring?.getAttribute("style")).toContain("2000ms");
	});

	it("should expose its label and remove aria-hidden when decorative is false and label is set", async () => {
		const { container } = await setup({
			decorative: false,
			label: "2 novas notificações",
		});

		const root = container.querySelector("span");
		expect(root).not.toHaveAttribute("aria-hidden");
		expect(screen.getByText("2 novas notificações")).toBeInTheDocument();
	});
});
