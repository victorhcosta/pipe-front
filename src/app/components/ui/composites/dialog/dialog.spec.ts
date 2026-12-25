import { provideNoopAnimations } from "@angular/platform-browser/animations";
import { signal } from "@angular/core";

import { fireEvent, render, screen } from "@testing-library/angular";
import userEvent from "@testing-library/user-event";

import { DialogComponent, type DialogSize, type DialogType } from "./dialog.component";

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


describe("DialogComponent", () => {
	async function setup(
		props: {
			open?: boolean;
			size?: DialogSize;
			type?: DialogType;
			title?: string;
			description?: string;
			showClose?: boolean;
			closeOnOverlay?: boolean;
			closeOnEscape?: boolean;
			loading?: boolean;
			onOpenChange?: (open: boolean) => void;
		} = {},
	) {
		return render(DialogComponent, {
			providers: [provideNoopAnimations()],
			componentProperties: {
				open: signal(props.open ?? false),
				size: signal(props.size ?? "default"),
				type: signal(props.type ?? "default"),
				title: signal(props.title ?? ""),
				description: signal(props.description ?? ""),
				showClose: signal(props.showClose ?? true),
				closeOnOverlay: signal(props.closeOnOverlay ?? true),
				closeOnEscape: signal(props.closeOnEscape ?? true),
				loading: signal(props.loading ?? false),
				openChange: { emit: props.onOpenChange ?? (() => {}) },
			} as never,
		});
	}

	it("should render nothing when open is false", async () => {
		await setup({ open: false });

		expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
	});

	it("should render a dialog with title and description when open is true", async () => {
		await setup({
			open: true,
			title: "Salvar alterações",
			description: "Revise os dados",
		});

		expect(screen.getByRole("dialog")).toHaveAttribute("aria-modal", "true");
		expect(screen.getByRole("dialog")).toHaveAccessibleName("Salvar alterações");
		expect(screen.getByRole("dialog")).toHaveAccessibleDescription("Revise os dados");
	});

	it("should render an alertdialog when type is alert", async () => {
		await setup({ open: true, type: "alert", title: "Excluir?" });

		expect(screen.getByRole("alertdialog")).toBeInTheDocument();
	});

	it("should set aria-busy when loading is true", async () => {
		await setup({ open: true, title: "Enviando", loading: true });

		expect(screen.getByRole("dialog")).toHaveAttribute("aria-busy", "true");
	});

	it("should emit openChange false when the close button is clicked", async () => {
		const user = userEvent.setup();
		const onOpenChange = vi.fn();
		await setup({ open: true, title: "Fechar", onOpenChange });

		await user.click(screen.getByRole("button", { name: "Fechar" }));

		expect(onOpenChange).toHaveBeenCalledWith(false);
	});

	it("shouldn't render the close button when showClose is false", async () => {
		await setup({ open: true, title: "Obrigatório", showClose: false });

		expect(screen.queryByRole("button", { name: "Fechar" })).not.toBeInTheDocument();
	});

	it("should emit openChange false when Escape is pressed and closeOnEscape is true", async () => {
		const onOpenChange = vi.fn();
		await setup({ open: true, closeOnEscape: true, onOpenChange });

		fireEvent.keyDown(document, { key: "Escape" });

		expect(onOpenChange).toHaveBeenCalledWith(false);
	});

	it("shouldn't emit openChange when Escape is pressed and closeOnEscape is false", async () => {
		const onOpenChange = vi.fn();
		await setup({ open: true, closeOnEscape: false, onOpenChange });

		fireEvent.keyDown(document, { key: "Escape" });

		expect(onOpenChange).not.toHaveBeenCalled();
	});

	it("should emit openChange false when the overlay is clicked and closeOnOverlay is true", async () => {
		const onOpenChange = vi.fn();
		const { container } = await setup({
			open: true,
			closeOnOverlay: true,
			onOpenChange,
		});

		const overlay = container.querySelector<HTMLElement>(".bg-neutral-950\\/50");
		expect(overlay).not.toBeNull();
		if (overlay) {
			fireEvent.click(overlay);
		}

		expect(onOpenChange).toHaveBeenCalledWith(false);
	});

	it("shouldn't emit openChange when the overlay is clicked and closeOnOverlay is false", async () => {
		const onOpenChange = vi.fn();
		const { container } = await setup({
			open: true,
			closeOnOverlay: false,
			onOpenChange,
		});

		const overlay = container.querySelector<HTMLElement>(".bg-neutral-950\\/50");
		expect(overlay).not.toBeNull();
		if (overlay) {
			fireEvent.click(overlay);
		}

		expect(onOpenChange).not.toHaveBeenCalled();
	});
});
