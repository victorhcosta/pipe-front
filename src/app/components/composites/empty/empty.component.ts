import { Component, computed, input, output } from "@angular/core";

export type EmptySize = "sm" | "md" | "lg";
export type EmptyState =
	| "default"
	| "with-action"
	| "with-secondary-action"
	| "compact";

export interface EmptyAction {
	label: string;
	onClick?: () => void;
}

@Component({
	selector: "app-empty",
	template: `
		<section [class]="containerClasses()">
			@if (state() !== "compact") {
				<span aria-hidden="true" [class]="illustrationClasses()">
					<svg
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.75"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="size-full"
					>
						@switch (illustration()) {
							@case ("file-check") {
								<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
								<path d="M14 3v5h5" />
								<path d="m9 15 2 2 4-4" />
							}
							@case ("search-x") {
								<circle cx="11" cy="11" r="7" />
								<path d="m20 20-3.5-3.5" />
								<path d="m9 9 4 4" />
								<path d="m13 9-4 4" />
							}
							@case ("filter") {
								<path d="M3 5h18l-7 8v5l-4 2v-7z" />
							}
							@case ("inbox") {
								<path d="M4 4h16v16H4z" />
								<path d="M4 13h4l2 3h4l2-3h4" />
							}
							@default {
								<path d="M4 4h16v16H4z" />
								<path d="M8 12h8" />
								<path d="M8 16h5" />
							}
						}
					</svg>
				</span>
			}

			@if (headingLevel() === 3) {
				<h3 [class]="titleClasses()">{{ title() }}</h3>
			} @else {
				<h2 [class]="titleClasses()">{{ title() }}</h2>
			}

			@if (description()) {
				<p [class]="descriptionClasses()">{{ description() }}</p>
			}

			@if (primaryAction() || (primaryAction() && secondaryAction())) {
				<div [class]="actionsClasses()">
					@if (primaryAction(); as primary) {
						<button type="button" [class]="primaryButtonClasses()" (click)="handlePrimary()">
							{{ primary.label }}
						</button>
					}
					@if (primaryAction() && secondaryAction(); as both) {
						@if (secondaryAction(); as secondary) {
							<button
								type="button"
								[class]="secondaryButtonClasses()"
								(click)="handleSecondary()"
							>
								{{ secondary.label }}
							</button>
						}
					}
				</div>
			}
		</section>
	`,
})
export class EmptyComponent {
	readonly size = input<EmptySize>("md");
	readonly state = input<EmptyState>("default");
	readonly illustration = input<string>("inbox");
	readonly title = input<string>("");
	readonly description = input<string>("");
	readonly primaryAction = input<EmptyAction | null>(null);
	readonly secondaryAction = input<EmptyAction | null>(null);
	readonly headingLevel = input<2 | 3>(2);
	readonly onAction = output<string>();

	readonly containerClasses = computed(() => {
		const padding =
			this.state() === "compact"
				? "px-4 py-6"
				: this.size() === "lg"
					? "px-6 py-16"
					: "px-6 py-12";
		return ["flex w-full flex-col items-center justify-center text-center animate-enter motion-reduce:animate-none", padding].join(
			" ",
		);
	});

	readonly illustrationClasses = computed(() => {
		const sizeClass = {
			sm: "size-10",
			md: "size-16",
			lg: "size-24",
		}[this.size()];
		return ["mb-3 inline-flex flex-shrink-0 text-muted", sizeClass].join(" ");
	});

	readonly titleClasses = computed(() => {
		if (this.state() === "compact") {
			return "text-base font-bold text-foreground";
		}
		const sizeClass = {
			sm: "text-sm",
			md: "text-lg",
			lg: "text-2xl",
		}[this.size()];
		return ["font-bold text-foreground", sizeClass].join(" ");
	});

	readonly descriptionClasses = computed(() => {
		const sizeClass =
			this.state() === "compact"
				? "text-xs"
				: {
						sm: "text-xs",
						md: "text-sm",
						lg: "text-base",
					}[this.size()];
		return ["mt-2 max-w-md text-muted", sizeClass].join(" ");
	});

	readonly actionsClasses = computed(() => {
		return this.state() === "compact"
			? "mt-4 flex flex-wrap items-center justify-center gap-2"
			: "mt-6 flex flex-wrap items-center justify-center gap-3";
	});

	readonly primaryButtonClasses = computed(() =>
		[
			"inline-flex items-center justify-center rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover active:bg-primary-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
			this.size() === "sm" ? "h-9 px-3.5 py-1.5 text-[13px]" : "",
		].join(" "),
	);

	readonly secondaryButtonClasses = computed(() =>
		[
			"inline-flex items-center justify-center rounded-md border border-primary bg-transparent px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
			this.size() === "sm" ? "h-9 px-3.5 py-1.5 text-[13px]" : "",
		].join(" "),
	);

	handlePrimary(): void {
		const primary = this.primaryAction();
		if (!primary) return;
		primary.onClick?.();
		this.onAction.emit("primary");
	}

	handleSecondary(): void {
		const secondary = this.secondaryAction();
		if (!secondary) return;
		secondary.onClick?.();
		this.onAction.emit("secondary");
	}
}
