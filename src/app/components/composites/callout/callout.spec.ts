import { signal } from "@angular/core";

import { render, screen } from "@testing-library/angular";
import userEvent from "@testing-library/user-event";

import { CalloutComponent, type CalloutSize, type CalloutType } from "./callout.component";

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


describe("CalloutComponent", () => {
	async function setup(
		props: {
			type?: CalloutType;
			size?: CalloutSize;
			title?: string;
			body?: string;
			dismissible?: boolean;
			role?: "status" | "alert" | "region";
			onDismiss?: () => void;
		} = {},
	) {
		return render(CalloutComponent, {
			componentProperties: {
				type: signal(props.type ?? "info"),
				size: signal(props.size ?? "default"),
				title: signal(props.title ?? ""),
				body: signal(props.body ?? "Mensagem de teste"),
				dismissible: signal(props.dismissible ?? false),
				role: signal(props.role ?? "status"),
				onDismiss: { emit: props.onDismiss ?? (() => {}) },
			} as never,
		});
	}

	it("should render the body with status role when type is info", async () => {
		await setup({ type: "info", body: "Informação importante" });

		const callout = screen.getByRole("status");
		expect(callout).toHaveTextContent("Informação importante");
	});

	it("should render the title when title is provided", async () => {
		await setup({ title: "Título do aviso", body: "Corpo" });

		expect(screen.getByText("Título do aviso")).toBeInTheDocument();
	});

	it("shouldn't render a title element when title is empty", async () => {
		const { container } = await setup({ title: "", body: "Somente corpo" });

		expect(container.querySelectorAll("p")).toHaveLength(1);
	});

	it("should use alert role when type is danger", async () => {
		await setup({ type: "danger", body: "Erro crítico" });

		expect(screen.getByRole("alert")).toHaveTextContent("Erro crítico");
	});

	it("should render the dismiss button when dismissible is true", async () => {
		await setup({ type: "warning", dismissible: true });

		expect(screen.getByRole("button", { name: "Dismiss warning" })).toBeInTheDocument();
	});

	it("shouldn't render the dismiss button when dismissible is false", async () => {
		await setup({ dismissible: false });

		expect(screen.queryByRole("button")).not.toBeInTheDocument();
	});

	it("should emit onDismiss when the dismiss button is clicked", async () => {
		const user = userEvent.setup();
		const onDismiss = vi.fn();
		await setup({ dismissible: true, onDismiss });

		await user.click(screen.getByRole("button"));

		expect(onDismiss).toHaveBeenCalledTimes(1);
	});

	it("should mark the icon as decorative when rendering", async () => {
		const { container } = await setup({ type: "success" });

		const icon = container.querySelector('[aria-hidden="true"]');
		expect(icon).toBeInTheDocument();
	});
});
