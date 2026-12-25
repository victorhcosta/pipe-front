import { NgTemplateOutlet } from "@angular/common";
import { Component, computed, input, output } from "@angular/core";

export type BadgeType =
	| "default"
	| "secondary"
	| "success"
	| "warning"
	| "danger"
	| "info"
	| "accent";
export type BadgeAppearance = "soft" | "solid" | "outline";
export type BadgeSize = "sm" | "default" | "lg";

@Component({
	selector: "app-badge",
	host: { class: "inline-flex" },
	imports: [NgTemplateOutlet],
	template: `
		@if (element() === "a") {
			<a
				[href]="disabled() ? null : href() || null"
				[class]="badgeClasses()"
				[attr.aria-disabled]="disabled() ? 'true' : null"
				[attr.tabindex]="disabled() ? -1 : null"
				(click)="handleRootClick($event)"
			>
				<ng-container [ngTemplateOutlet]="content" />
			</a>
		} @else if (element() === "button") {
			<button
				type="button"
				[class]="badgeClasses()"
				[disabled]="disabled()"
				(click)="handleRootClick($event)"
			>
				<ng-container [ngTemplateOutlet]="content" />
			</button>
		} @else {
			<span [class]="badgeClasses()">
				<ng-container [ngTemplateOutlet]="content" />
			</span>
		}

		<ng-template #content>
			@if (dot()) {
				<span
					[class]="dotClasses()"
					class="shrink-0 rounded-full bg-current"
					aria-hidden="true"
				></span>
			}
			@if (icon()) {
				<svg
					[class]="iconClasses()"
					class="shrink-0"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path d="m5 12 4 4L19 6" />
				</svg>
			}
			<span>{{ children() }}</span>
			@if (dismissible()) {
				@if (element() === "span") {
					<button
						type="button"
						class="-mr-0.5 inline-flex size-3.5 shrink-0 items-center justify-center rounded-full transition-colors duration-100 hover:bg-black/10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50"
						[attr.aria-label]="'Remover ' + children()"
						[disabled]="disabled()"
						(click)="handleDismiss($event)"
					>
						<svg
							class="size-3"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<path d="M18 6 6 18" />
							<path d="m6 6 12 12" />
						</svg>
					</button>
				} @else {
					<span
						role="button"
						tabindex="0"
						class="-mr-0.5 inline-flex size-3.5 shrink-0 items-center justify-center rounded-full transition-colors duration-100 hover:bg-black/10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring"
						[attr.aria-label]="'Remover ' + children()"
						[attr.aria-disabled]="disabled() ? 'true' : null"
						(click)="handleDismiss($event)"
						(keydown)="handleDismissKeydown($event)"
					>
						<svg
							class="size-3"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<path d="M18 6 6 18" />
							<path d="m6 6 12 12" />
						</svg>
					</span>
				}
			}
		</ng-template>
	`,
})
export class BadgeComponent {
	readonly type = input<BadgeType>("default");
	readonly appearance = input<BadgeAppearance>("soft");
	readonly size = input<BadgeSize>("default");
	readonly dot = input<boolean>(false);
	readonly icon = input<string>("");
	readonly dismissible = input<boolean>(false);
	readonly children = input<string>("");
	readonly element = input<"span" | "a" | "button">("span", {
		alias: "as",
	});
	readonly href = input<string>("");
	readonly disabled = input<boolean>(false);

	readonly onDismiss = output<void>();

	readonly badgeClasses = computed(() => {
		const soft: Record<BadgeType, string> = {
			default: "bg-neutral-100 text-neutral-700",
			secondary: "bg-neutral-100 text-neutral-700",
			accent: "bg-violet-100 text-violet-700",
			success: "bg-green-100 text-success-text",
			warning: "bg-amber-100 text-warning-text",
			danger: "bg-red-100 text-danger-text",
			info: "bg-sky-100 text-info-text",
		};
		const solid: Record<BadgeType, string> = {
			default: "bg-neutral-600 text-white",
			secondary: "bg-neutral-600 text-white",
			accent: "bg-accent text-white",
			success: "bg-success text-white",
			warning: "bg-warning text-white",
			danger: "bg-danger text-white",
			info: "bg-info text-white",
		};
		const outline: Record<BadgeType, string> = {
			default: "border border-neutral-300 bg-transparent text-neutral-700",
			secondary: "border border-neutral-300 bg-transparent text-neutral-700",
			accent: "border border-violet-300 bg-transparent text-violet-700",
			success: "border border-green-300 bg-transparent text-success-text",
			warning: "border border-amber-300 bg-transparent text-warning-text",
			danger: "border border-red-300 bg-transparent text-danger-text",
			info: "border border-sky-300 bg-transparent text-info-text",
		};
		const sizeClasses: Record<BadgeSize, string> = {
			sm: "px-1.5 py-px text-[11px]",
			default: "px-2 py-0.5 text-xs",
			lg: "px-2.5 py-1 text-[13px]",
		};

		const appearanceMap = {
			soft,
			solid,
			outline,
		}[this.appearance()];

		const colorClasses = this.disabled()
			? "border border-disabled-border bg-disabled-surface text-neutral-400"
			: appearanceMap[this.type()];

		const interactive = this.element() !== "span" || this.dismissible();
		const interactiveClasses = interactive
			? "transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
			: "";
		const cursorClasses = this.disabled()
			? "cursor-not-allowed"
			: interactive
				? "cursor-pointer"
				: "";

		return [
			"transition-all duration-150 hover:-translate-y-px motion-reduce:transition-none motion-reduce:hover:translate-y-0",
			"inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-full align-middle font-semibold leading-none",
			sizeClasses[this.size()],
			colorClasses,
			interactiveClasses,
			cursorClasses,
		]
			.filter(Boolean)
			.join(" ");
	});

	readonly dotClasses = computed(() => {
		const sizeClasses: Record<BadgeSize, string> = {
			sm: "size-[5px]",
			default: "size-1.5",
			lg: "size-[7px]",
		};
		return sizeClasses[this.size()];
	});

	readonly iconClasses = computed(() => {
		const sizeClasses: Record<BadgeSize, string> = {
			sm: "size-2.5",
			default: "size-3",
			lg: "size-3.5",
		};
		return sizeClasses[this.size()];
	});

	handleRootClick(event: Event): void {
		if (this.disabled()) {
			event.preventDefault();
		}
	}

	handleDismiss(event: Event): void {
		event.preventDefault();
		event.stopPropagation();
		if (this.disabled()) return;
		this.onDismiss.emit();
	}

	handleDismissKeydown(event: KeyboardEvent): void {
		if (event.key !== "Enter" && event.key !== " ") return;
		event.preventDefault();
		this.handleDismiss(event);
	}
}
