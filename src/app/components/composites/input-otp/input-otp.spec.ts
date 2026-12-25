import { signal } from "@angular/core";

import { fireEvent, render, screen } from "@testing-library/angular";

import { InputOtpComponent } from "./input-otp.component";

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


describe("InputOtpComponent", () => {
	async function setup(
		props: {
			length?: number;
			size?: "default" | "sm";
			masked?: boolean;
			autoFocus?: boolean;
			disabled?: boolean;
			error?: boolean;
			ariaLabel?: string;
			cellAriaLabel?: string;
			onComplete?: (code: string) => void;
			onChange?: (event: { code: string; index: number }) => void;
		} = {},
	) {
		return render(InputOtpComponent, {
			componentProperties: {
				length: signal(props.length ?? 6),
				size: signal(props.size ?? "default"),
				masked: signal(props.masked ?? false),
				autoFocus: signal(props.autoFocus ?? true),
				disabled: signal(props.disabled ?? false),
				error: signal(props.error ?? false),
				ariaLabel: signal(props.ariaLabel ?? "Código de verificação"),
				cellAriaLabel: signal(
					props.cellAriaLabel ?? "Digit {index} of {length}",
				),
				onComplete: { emit: props.onComplete ?? (() => {}) },
				onChange: { emit: props.onChange ?? (() => {}) },
			} as never,
		});
	}

	it("should render six labeled cells when no props are provided", async () => {
		await setup();

		expect(
			screen.getByRole("group", { name: "Código de verificação" }),
		).toBeInTheDocument();
		expect(screen.getAllByRole("textbox")).toHaveLength(6);
		expect(screen.getByLabelText("Digit 1 of 6")).toBeInTheDocument();
		expect(screen.getByLabelText("Digit 6 of 6")).toBeInTheDocument();
	});

	it("should render four cells when length is four", async () => {
		await setup({ length: 4 });

		expect(screen.getAllByRole("textbox")).toHaveLength(4);
		expect(screen.getByLabelText("Digit 4 of 4")).toBeInTheDocument();
	});

	it("should apply compact dimensions when size is sm", async () => {
		await setup({ size: "sm" });

		expect(screen.getByLabelText("Digit 1 of 6")).toHaveClass("h-11", "w-10");
	});

	it("should move focus to the next cell when a digit is entered and autoFocus is true", async () => {
		await setup();

		const first = screen.getByLabelText("Digit 1 of 6");
		first.focus();
		fireEvent.input(first, { target: { value: "4" } });

		expect(screen.getByLabelText("Digit 2 of 6")).toHaveFocus();
	});

	it("shouldn't move focus when autoFocus is false", async () => {
		await setup({ autoFocus: false });

		const first = screen.getByLabelText("Digit 1 of 6");
		first.focus();
		fireEvent.input(first, { target: { value: "4" } });

		expect(first).toHaveFocus();
	});

	it("should emit onChange with the partial code when a digit is entered", async () => {
		const onChange = vi.fn();
		await setup({ onChange });

		fireEvent.input(screen.getByLabelText("Digit 1 of 6"), {
			target: { value: "7" },
		});

		expect(onChange).toHaveBeenCalledWith({ code: "7", index: 0 });
	});

	it("should emit onComplete with the code when all cells are filled", async () => {
		const onComplete = vi.fn();
		await setup({ length: 4, onComplete });

		const digits = ["1", "2", "3", "4"];
		digits.forEach((digit, index) => {
			fireEvent.input(screen.getByLabelText(`Digit ${index + 1} of 4`), {
				target: { value: digit },
			});
		});

		expect(onComplete).toHaveBeenCalledWith("1234");
	});

	it("should display bullets instead of digits when masked is true", async () => {
		await setup({ masked: true });

		const first = screen.getByLabelText("Digit 1 of 6");
		fireEvent.input(first, { target: { value: "5" } });

		expect(first).toHaveValue("•");
	});

	it("should mark the group invalid and announce the error when error is true", async () => {
		await setup({ error: true });

		const group = screen.getByRole("group", { name: "Código de verificação" });
		expect(group).toHaveAttribute("aria-invalid", "true");
		expect(group).toHaveAttribute("aria-describedby");
		expect(screen.getByRole("alert")).toHaveTextContent("Código inválido");
	});

	it("should disable all cells when disabled is true", async () => {
		await setup({ disabled: true });

		const inputs = screen.getAllByRole("textbox");
		inputs.forEach((input) => {
			expect(input).toBeDisabled();
			expect(input).toHaveAttribute("aria-disabled", "true");
		});
	});

	it("should move focus to the previous cell when Backspace is pressed on an empty cell", async () => {
		await setup();

		const second = screen.getByLabelText("Digit 2 of 6");
		second.focus();
		fireEvent.keyDown(second, { key: "Backspace" });

		expect(screen.getByLabelText("Digit 1 of 6")).toHaveFocus();
	});

	it("should fill cells sequentially when a code is pasted", async () => {
		const onComplete = vi.fn();
		await setup({ length: 4, onComplete });

		const first = screen.getByLabelText("Digit 1 of 4");
		fireEvent.paste(first, {
			clipboardData: { getData: () => "9876" },
		});

		expect(screen.getByLabelText("Digit 1 of 4")).toHaveValue("9");
		expect(screen.getByLabelText("Digit 4 of 4")).toHaveValue("6");
		expect(onComplete).toHaveBeenCalledWith("9876");
	});
});
