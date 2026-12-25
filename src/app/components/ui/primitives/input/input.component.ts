import { AfterViewInit, Component, ElementRef, afterEveryRender, computed, inject, input, output, signal } from "@angular/core";
import type { ErrorStateMatcher } from "@angular/material/core";
import { MatFormField, MatLabel, MatPrefix, MatSuffix } from "@angular/material/form-field";
import { MatInput } from "@angular/material/input";

export type InputType =
	| "text"
	| "email"
	| "password"
	| "number"
	| "search"
	| "tel"
	| "url"
	| "date"
	| "datetime-local"
	| "time"
	| "week"
	| "month";

export type InputAppearance = "full-border" | "underline";
export type InputSize = "xs" | "sm" | "default" | "lg" | "full";

let nextInputId = 0;

@Component({
	selector: "app-input",
	imports: [MatFormField, MatLabel, MatPrefix, MatSuffix, MatInput],
	template: `
		<div [class]="wrapperClasses()">
			<mat-form-field
				[appearance]="materialAppearance()"
				subscriptSizing="dynamic"
				[class]="fieldClasses()"
			>
				<mat-label>{{ label() }}</mat-label>
				@if (leadingIcon()) {
					<span matPrefix class="mr-2 inline-flex text-muted" aria-hidden="true">
						<svg
							class="size-4"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
						>
							<circle cx="11" cy="11" r="7" />
							<line x1="21" y1="21" x2="16.65" y2="16.65" />
						</svg>
					</span>
				}
				<input
					matInput
					[type]="effectiveType()"
					[value]="value()"
					[placeholder]="placeholder()"
					[name]="name()"
					[autocomplete]="autocomplete()"
					[attr.inputmode]="inputMode() || null"
					[disabled]="disabled()"
					[readonly]="readonly()"
					[required]="required()"
					[errorStateMatcher]="errorStateMatcher"
					[attr.aria-describedby]="describedBy()"
					[attr.aria-invalid]="error() ? 'true' : null"
					[attr.aria-busy]="loading() || null"
					(input)="handleInput($event)"
				/>
				@if (loading()) {
					<span
						matSuffix
						class="mr-2 inline-flex items-center gap-1 text-muted"
						role="status"
					>
						<span
							class="inline-block size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
							aria-hidden="true"
						></span>
						<span class="sr-only">Carregando</span>
					</span>
				}
				@if (showStepper() && type() === "number") {
					<span matSuffix class="mr-1 inline-flex items-center">
						<button
							type="button"
							class="inline-flex size-6 items-center justify-center rounded text-muted hover:bg-surface-raised"
							aria-label="Decrementar"
							[disabled]="disabled() || readonly()"
							(click)="step(-1)"
						>
							−
						</button>
						<button
							type="button"
							class="inline-flex size-6 items-center justify-center rounded text-muted hover:bg-surface-raised"
							aria-label="Incrementar"
							[disabled]="disabled() || readonly()"
							(click)="step(1)"
						>
							+
						</button>
					</span>
				}
				@if (showPasswordToggle() && type() === "password") {
					<button
						matSuffix
						type="button"
						class="mr-1 inline-flex items-center rounded px-1 text-muted hover:text-foreground"
						[attr.aria-label]="showPassword() ? 'Ocultar senha' : 'Mostrar senha'"
						[attr.aria-pressed]="showPassword()"
						(click)="togglePassword()"
					>
						<svg
							class="size-4"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							aria-hidden="true"
						>
							<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
							<circle cx="12" cy="12" r="3" />
						</svg>
					</button>
				}
				@if (trailingIcon()) {
					<span matSuffix class="mr-2 inline-flex text-muted" aria-hidden="true">
						<svg
							class="size-4"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
						>
							<path d="M5 12h14" />
							<path d="m13 6 6 6-6 6" />
						</svg>
					</span>
				}
			</mat-form-field>

			@if (error()) {
				<p [id]="errorId" class="mt-1.5 flex items-center gap-1 text-sm text-danger-text">
					<svg
						class="size-4 shrink-0"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						aria-hidden="true"
					>
						<circle cx="12" cy="12" r="10" />
						<line x1="12" y1="8" x2="12" y2="12" />
						<line x1="12" y1="16" x2="12.01" y2="16" />
					</svg>
					{{ error() }}
				</p>
			} @else if (description()) {
				<p [id]="descriptionId" class="mt-1.5 text-sm text-muted">
					{{ description() }}
				</p>
			}
		</div>
	`,
})
export class InputComponent implements AfterViewInit {
	private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
	readonly type = input<InputType>("text");
	readonly appearance = input<InputAppearance>("full-border");
	readonly size = input<InputSize>("default");
	readonly value = input<string>("");
	readonly placeholder = input<string>("");
	readonly label = input<string>("");
	readonly description = input<string>("");
	readonly error = input<string>("");
	readonly name = input<string>("");
	readonly autocomplete = input<string>("off");
	readonly inputMode = input<string>("");
	readonly leadingIcon = input<boolean>(false);
	readonly trailingIcon = input<boolean>(false);
	readonly showPasswordToggle = input<boolean>(false);
	readonly showStepper = input<boolean>(false);
	readonly loading = input<boolean>(false);
	readonly disabled = input<boolean>(false);
	readonly readonly = input<boolean>(false);
	readonly required = input<boolean>(false);
	readonly onChange = output<string>();

	readonly errorId = `input-error-${nextInputId++}`;
	readonly descriptionId = `input-description-${nextInputId++}`;
	readonly errorStateMatcher: ErrorStateMatcher = {
		isErrorState: () => Boolean(this.error()),
	};
	readonly showPassword = signal(false);


	constructor() {
		afterEveryRender(() => this.syncInvalidState());
	}

	ngAfterViewInit(): void {
		this.syncInvalidState();
	}

	private syncInvalidState(): void {
		const element = this.host.nativeElement.querySelector<HTMLInputElement>("input");
		const invalid = Boolean(this.error());
		if (!element) return;
		if (invalid) element.setAttribute("aria-invalid", "true");
		else element.removeAttribute("aria-invalid");
	}

	readonly effectiveType = computed(() =>
		this.type() === "password" && this.showPassword() ? "text" : this.type(),
	);

	readonly materialAppearance = computed<"fill" | "outline">(() =>
		this.appearance() === "underline" ? "fill" : "outline",
	);

	readonly describedBy = computed(() => {
		if (this.error()) {
			return this.errorId;
		}
		if (this.description()) {
			return this.descriptionId;
		}
		return null;
	});

	readonly wrapperClasses = computed(() =>
		this.size() === "full" ? "block w-full" : "block",
	);

	readonly fieldClasses = computed(() => {
		const sizes: Record<InputSize, string> = {
			xs: "text-xs",
			sm: "text-sm",
			default: "text-base",
			lg: "text-lg",
			full: "w-full text-base",
		};
		return ["w-full", sizes[this.size()], "transition-shadow duration-150 ease-out motion-reduce:transition-none"].join(" ");
	});

	handleInput(event: Event): void {
		const target = event.target as HTMLInputElement | null;
		if (target) {
			this.onChange.emit(target.value);
		}
	}

	togglePassword(): void {
		this.showPassword.update((visible) => !visible);
	}

	step(delta: number): void {
		const current = Number(this.value() || "0");
		const next = Number.isFinite(current) ? current + delta : delta;
		this.onChange.emit(String(next));
	}
}
