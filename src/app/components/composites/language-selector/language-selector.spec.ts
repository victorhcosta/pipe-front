import { signal } from "@angular/core";

import { render, screen } from "@testing-library/angular";
import userEvent from "@testing-library/user-event";

import { LanguageSelectorComponent, type LanguageCode } from "./language-selector.component";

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


describe("LanguageSelectorComponent", () => {
	async function setup(
		props: {
			value?: LanguageCode;
			options?: LanguageCode[];
			onOpenFocus?: boolean;
			compact?: boolean;
			open?: boolean;
			valueChange?: (value: LanguageCode) => void;
			openChange?: (open: boolean) => void;
		} = {},
	) {
		return render(LanguageSelectorComponent, {
			componentProperties: {
				value: signal(props.value ?? "EN"),
				options: signal(props.options ?? ["PT", "EN"]),
				onOpenFocus: signal(props.onOpenFocus ?? true),
				compact: signal(props.compact ?? false),
				open: signal(props.open ?? false),
				valueChange: { emit: props.valueChange ?? (() => {}) },
				openChange: { emit: props.openChange ?? (() => {}) },
			} as never,
		});
	}

	it("should render the trigger with the current locale when no props are provided", async () => {
		await setup();

		const trigger = screen.getByRole("button", { name: "Language: English" });
		expect(trigger).toBeInTheDocument();
		expect(trigger).toHaveAttribute("aria-haspopup", "listbox");
		expect(trigger).toHaveAttribute("aria-expanded", "false");
	});

	it("should render Portuguese label when value is PT", async () => {
		await setup({ value: "PT" });

		expect(
			screen.getByRole("button", { name: "Language: Português (BR)" }),
		).toHaveTextContent("Português (BR)");
	});

	it("should open the listbox with both options when the trigger is clicked", async () => {
		const user = userEvent.setup();
		const openChange = vi.fn();
		await setup({ openChange });

		await user.click(screen.getByRole("button", { name: "Language: English" }));

		expect(screen.getByRole("listbox", { name: "Language" })).toBeInTheDocument();
		expect(screen.getAllByRole("option")).toHaveLength(2);
		expect(screen.getByRole("option", { name: "English" })).toHaveAttribute(
			"aria-selected",
			"true",
		);
		expect(openChange).toHaveBeenCalledWith(true);
	});

	it("should emit valueChange and close the menu when an option is selected", async () => {
		const user = userEvent.setup();
		const valueChange = vi.fn();
		await setup({ open: true, valueChange });

		await user.click(screen.getByRole("option", { name: "Português (BR)" }));

		expect(valueChange).toHaveBeenCalledWith("PT");
		expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
		expect(
			screen.getByRole("button", { name: "Language: Português (BR)" }),
		).toHaveFocus();
	});

	it("should close the menu and restore focus when Escape is pressed", async () => {
		const user = userEvent.setup();
		const openChange = vi.fn();
		await setup({ open: true, openChange });

		await user.keyboard("{Escape}");

		expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
		expect(openChange).toHaveBeenCalledWith(false);
		expect(
			screen.getByRole("button", { name: "Language: English" }),
		).toHaveFocus();
	});

	it("should announce the locale change in a polite live region when selecting", async () => {
		const user = userEvent.setup();
		await setup({ open: true });

		await user.click(screen.getByRole("option", { name: "Português (BR)" }));

		expect(
			screen.getByText("Language changed to Português (BR)"),
		).toHaveAttribute("aria-live", "polite");
	});

	it("should render the compact trigger dimensions when compact is true", async () => {
		await setup({ compact: true });

		expect(
			screen.getByRole("button", { name: "Language: English" }),
		).toHaveClass("h-9", "min-w-[120px]");
	});
});
