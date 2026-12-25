import { signal } from "@angular/core";

import { fireEvent, render, screen } from "@testing-library/angular";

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

	AvatarComponent,
	type AvatarShape,
	type AvatarSize,
	type AvatarStatus,
	type AvatarType,
} from "./avatar.component";

describe("AvatarComponent", () => {
	async function setup(
		props: {
			type?: AvatarType;
			size?: AvatarSize;
			shape?: AvatarShape;
			src?: string;
			alt?: string;
			name?: string;
			initials?: string;
			fallback?: AvatarType;
			status?: AvatarStatus;
			statusLabel?: string;
			onError?: () => void;
		} = {},
	) {
		return render(AvatarComponent, {
			componentProperties: {
				type: signal(props.type ?? "initials"),
				size: signal(props.size ?? "default"),
				shape: signal(props.shape ?? "circle"),
				src: signal(props.src ?? ""),
				alt: signal(props.alt ?? ""),
				name: signal(props.name ?? "Ana Costa"),
				initials: signal(props.initials ?? ""),
				fallback: signal(props.fallback ?? "initials"),
				status: signal(props.status ?? "none"),
				statusLabel: signal(props.statusLabel ?? ""),
				onError: { emit: props.onError ?? (() => {}) },
			} as never,
		});
	}

	it("should render derived initials and an accessible name when no props are provided", async () => {
		await setup();

		const avatar = screen.getByRole("img", { name: "Ana Costa" });
		expect(avatar).toHaveTextContent("AC");
	});

	it("should render explicit initials when initials are provided", async () => {
		await setup({ name: "Ana Costa", initials: "mx" });

		expect(screen.getByRole("img", { name: "Ana Costa" })).toHaveTextContent(
			"MX",
		);
	});

	it("should render a decorative icon and role image when type is icon", async () => {
		const { container } = await setup({ type: "icon", name: "Time" });

		const avatar = screen.getByRole("img", { name: "Time" });
		expect(avatar.querySelector("svg")).toHaveAttribute(
			"aria-hidden",
			"true",
		);
		expect(container.querySelector("img")).toBeNull();
	});

	it("should apply the rounded shape class when shape is rounded", async () => {
		await setup({ shape: "rounded", name: "Pipe" });

		const avatar = screen.getByRole("img", { name: "Pipe" });
		expect(avatar.className).toContain("rounded-lg");
		expect(avatar.className).not.toContain("rounded-full");
	});

	it("should render the status dot and include the status label when status is set", async () => {
		const { container } = await setup({
			name: "Lucas Pereira",
			status: "online",
			statusLabel: "Online",
		});

		expect(
			screen.getByRole("img", { name: "Lucas Pereira, Online" }),
		).toBeInTheDocument();
		const dot = container.querySelector('[data-status="online"]');
		expect(dot).toBeInTheDocument();
		expect(dot).toHaveAttribute("aria-hidden", "true");
		expect(dot?.className).toContain("bg-success");
	});

	it("shouldn't render a status dot when status is none", async () => {
		const { container } = await setup({ name: "Ana Costa", status: "none" });

		expect(container.querySelector("[data-status]")).toBeNull();
	});

	it("should render the image with alt text when type is image and src is provided", async () => {
		await setup({
			type: "image",
			src: "https://example.com/ana.png",
			alt: "Ana Costa",
			name: "Ana Costa",
		});

		const image = screen.getByAltText("Ana Costa");
		expect(image).toHaveAttribute("src", "https://example.com/ana.png");
	});

	it("should switch to the fallback and emit onError when the image fails to load", async () => {
		const onError = vi.fn();
		const { container } = await setup({
			type: "image",
			src: "https://example.com/missing.png",
			alt: "Ana Costa",
			name: "Ana Costa",
			fallback: "icon",
			onError,
		});

		fireEvent.error(screen.getByAltText("Ana Costa"));

		expect(onError).toHaveBeenCalledTimes(1);
		expect(screen.queryByAltText("Ana Costa")).not.toBeInTheDocument();
		expect(container.querySelector("svg")).toBeInTheDocument();
		expect(
			screen.getByRole("img", { name: "Ana Costa" }),
		).toBeInTheDocument();
	});
});
