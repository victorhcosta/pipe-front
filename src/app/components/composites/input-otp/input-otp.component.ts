import { Component, ElementRef, computed, inject, input, output, signal } from "@angular/core";

let nextId = 0;

@Component({
	selector: "app-input-otp",
	host: { class: "block" },
	template: `
		<div class="flex flex-col items-center gap-2">
			<div
				role="group"
				[attr.aria-label]="ariaLabel()"
				[attr.aria-invalid]="error() ? 'true' : null"
				[attr.aria-describedby]="error() ? errorId : null"
				[class]="
					'flex items-center gap-2 ' +
					(error() ? 'motion-safe:animate-pulse' : '')
				"
			>
				@for (cell of indexes(); track cell) {
					<input
						#cellInput
						type="text"
						inputmode="numeric"
						autocomplete="one-time-code"
						maxlength="1"
						[value]="cellDisplay(cell)"
						[disabled]="disabled()"
						[attr.aria-label]="cellLabel(cell)"
						[attr.aria-disabled]="disabled() ? 'true' : null"
						[attr.aria-invalid]="error() ? 'true' : null"
						[class]="cellClasses()"
						(focus)="selectCell($event)"
						(input)="handleInput(cell, $event)"
						(keydown)="handleKeydown(cell, $event)"
						(paste)="handlePaste(cell, $event)"
					/>
				}
			</div>

			@if (error()) {
				<p
					[id]="errorId"
					role="alert"
					class="flex items-center gap-1.5 text-sm font-medium text-danger"
				>
					<svg
						class="size-4 shrink-0"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						aria-hidden="true"
					>
						<circle cx="12" cy="12" r="10" />
						<path d="M12 8v4M12 16h.01" />
					</svg>
					<span>Código inválido. Verifique os dígitos.</span>
				</p>
			}
		</div>
	`,
})
export class InputOtpComponent {
	private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

	readonly length = input<number>(6);
	readonly size = input<"default" | "sm">("default");
	readonly masked = input<boolean>(false);
	readonly autoFocus = input<boolean>(true);
	readonly disabled = input<boolean>(false);
	readonly error = input<boolean>(false);
	readonly ariaLabel = input<string>("Código de verificação");
	readonly cellAriaLabel = input<string>("Digit {index} of {length}");

	readonly onComplete = output<string>();
	readonly onChange = output<{ code: string; index: number }>();

	readonly errorId = `input-otp-error-${++nextId}`;

	readonly cells = signal<string[]>([]);

	readonly indexes = computed(() =>
		Array.from({ length: this.length() }, (_, index) => index),
	);

	readonly cellClasses = computed(() => {
		const dimensions =
			this.size() === "sm" ? "h-11 w-10 text-base" : "h-14 w-12 text-lg";
		const state = this.error()
			? "border-2 border-danger text-danger"
			: this.disabled()
				? "border border-disabled-border bg-disabled-surface text-disabled-foreground"
				: "border border-border bg-surface text-foreground focus:border-primary";
		return [
			dimensions,
			state,
			"rounded-md text-center font-semibold outline-none transition-colors duration-fast motion-reduce:transition-none",
			"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98] motion-reduce:active:scale-100",
			this.disabled() ? "cursor-not-allowed" : "",
		]
			.filter(Boolean)
			.join(" ");
	});

	cellDisplay(index: number): string {
		const value = this.cells()[index] ?? "";
		if (!value) {
			return "";
		}
		return this.masked() ? "•" : value;
	}

	cellLabel(index: number): string {
		return this.cellAriaLabel()
			.replace(/\{index\}/g, String(index + 1))
			.replace(/\{length\}/g, String(this.length()));
	}

	code(): string {
		return this.resolvedCells().join("");
	}

	private resolvedCells(): string[] {
		const current = this.cells();
		return this.indexes().map((index) => current[index] ?? "");
	}

	private inputs(): HTMLInputElement[] {
		return Array.from(
			this.host.nativeElement.querySelectorAll<HTMLInputElement>("input"),
		);
	}

	private focusCell(index: number): void {
		const target = this.inputs()[index];
		if (target) {
			target.focus();
			target.select();
		}
	}

	selectCell(event: Event): void {
		const input = event.target as HTMLInputElement;
		input.select();
	}

	handleInput(index: number, event: Event): void {
		if (this.disabled()) {
			return;
		}
		const input = event.target as HTMLInputElement;
		const digits = input.value.replace(/\D/g, "");
		const digit = digits.slice(-1);
		const next = this.resolvedCells();
		next[index] = digit;
		this.cells.set(next);
		const partial = next.join("");
		this.onChange.emit({ code: partial, index });

		if (digit && this.autoFocus() && index < this.length() - 1) {
			this.focusCell(index + 1);
		}

		const complete =
			next.length === this.length() && next.every((value) => value.length === 1);
		if (complete) {
			this.onComplete.emit(partial);
		}
	}

	handleKeydown(index: number, event: KeyboardEvent): void {
		if (this.disabled()) {
			return;
		}
		switch (event.key) {
			case "ArrowLeft":
				event.preventDefault();
				this.focusCell(Math.max(0, index - 1));
				break;
			case "ArrowRight":
				event.preventDefault();
				this.focusCell(Math.min(this.length() - 1, index + 1));
				break;
			case "Home":
				event.preventDefault();
				this.focusCell(0);
				break;
			case "End":
				event.preventDefault();
				this.focusCell(this.length() - 1);
				break;
			case "Backspace": {
				const current = this.cells()[index] ?? "";
				if (!current && index > 0) {
					event.preventDefault();
					this.focusCell(index - 1);
				}
				break;
			}
			default:
				break;
		}
	}

	handlePaste(index: number, event: ClipboardEvent): void {
		if (this.disabled()) {
			return;
		}
		event.preventDefault();
		const pasted = event.clipboardData?.getData("text") ?? "";
		const digits = pasted.replace(/\D/g, "").slice(0, this.length() - index);
		if (!digits) {
			return;
		}
		const next = this.resolvedCells();
		for (let offset = 0; offset < digits.length; offset++) {
			next[index + offset] = digits[offset];
		}
		this.cells.set(next);
		const partial = next.join("");
		this.onChange.emit({ code: partial, index });
		this.focusCell(Math.min(this.length() - 1, index + digits.length));
		if (next.length === this.length() && next.every((value) => value.length === 1)) {
			this.onComplete.emit(partial);
		}
	}
}
