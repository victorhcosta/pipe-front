import { DOCUMENT } from "@angular/common";
import {
	Component,
	ElementRef,
	computed,
	effect,
	inject,
	input,
	output,
	viewChild,
} from "@angular/core";
import { MatDialogModule } from "@angular/material/dialog";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";

export type DialogSize = "sm" | "default" | "lg" | "full";
export type DialogType = "default" | "alert" | "form";

let dialogIdCounter = 0;

@Component({
	selector: "app-dialog",
	imports: [MatDialogModule, MatProgressSpinnerModule],
	host: {
		"(document:keydown.escape)": "handleEscape($event)",
	},
	template: `
		@if (open()) {
			<div [class]="containerClasses()">
				<div
					class="absolute inset-0 bg-neutral-950/50"
					aria-hidden="true"
					(click)="handleOverlayClick($event)"
				></div>

				<div
					#panel
					[attr.role]="role()"
					aria-modal="true"
					[attr.aria-labelledby]="title() ? titleId : null"
					[attr.aria-describedby]="description() ? descriptionId : null"
					[attr.aria-busy]="loading() || null"
					[class]="panelClasses()"
					tabindex="-1"
					(keydown)="handleKeydown($event)"
				>
					<header
						mat-dialog-title
						[class]="headerClasses()"
					>
						@if (type() === 'alert') {
							<span
								class="inline-flex size-10 items-center justify-center rounded-full bg-danger/10 text-danger"
								aria-hidden="true"
							>
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="2"
									class="size-5"
								>
									<path d="M12 9v4" />
									<path d="M12 17h.01" />
									<path d="M10.3 3.9 2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
								</svg>
							</span>
						}

						<div class="min-w-0 flex-1">
							@if (title()) {
								<h2
									[id]="titleId"
									class="text-base font-semibold leading-6 text-foreground"
								>
									{{ title() }}
								</h2>
							}
							@if (description()) {
								<p
									[id]="descriptionId"
									class="mt-1 text-sm text-muted"
								>
									{{ description() }}
								</p>
							}
						</div>

						@if (showClose()) {
							<button
								type="button"
								class="inline-flex size-9 shrink-0 items-center justify-center rounded-md text-muted transition-colors hover:bg-neutral-100 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
								aria-label="Fechar"
								(click)="requestClose()"
							>
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="2"
									class="size-4"
									aria-hidden="true"
								>
									<path d="M18 6 6 18" />
									<path d="m6 6 12 12" />
								</svg>
							</button>
						}
					</header>

					<div
						mat-dialog-content
						class="max-h-[60vh] flex-1 overflow-y-auto px-6 py-4 text-sm text-foreground"
					>
						<ng-content />
					</div>

					<footer
						mat-dialog-actions
						class="flex flex-wrap items-center justify-end gap-2 border-t border-border px-6 py-4 empty:hidden"
					>
						@if (loading()) {
							<span
								class="mr-auto inline-flex items-center gap-2 text-xs text-muted"
								aria-hidden="true"
							>
								<mat-progress-spinner
									mode="indeterminate"
									[diameter]="18"
								/>
								Processando...
							</span>
						}
						<ng-content select="[dialogFooter]" />
					</footer>
				</div>
			</div>
		}
	`,
})
export class DialogComponent {
	private readonly document = inject(DOCUMENT);
	private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
	private readonly panel = viewChild<ElementRef<HTMLElement>>("panel");

	protected readonly titleId = `app-dialog-title-${++dialogIdCounter}`;
	protected readonly descriptionId = `app-dialog-description-${dialogIdCounter}`;

	readonly open = input<boolean>(false);
	readonly size = input<DialogSize>("default");
	readonly type = input<DialogType>("default");
	readonly title = input<string>("");
	readonly description = input<string>("");
	readonly showClose = input<boolean>(true);
	readonly closeOnOverlay = input<boolean>(true);
	readonly closeOnEscape = input<boolean>(true);
	readonly loading = input<boolean>(false);

	readonly openChange = output<boolean>();

	readonly role = computed(() => (this.type() === "alert" ? "alertdialog" : "dialog"));

	readonly containerClasses = computed(() =>
		this.size() === "full"
			? "fixed inset-0 z-50 flex items-stretch justify-center p-0"
			: "fixed inset-0 z-50 flex items-center justify-center p-4",
	);

	readonly panelClasses = computed(() => {
		const sizeClasses: Record<DialogSize, string> = {
			sm: "max-w-[400px]",
			default: "max-w-[480px]",
			lg: "max-w-[640px]",
			full: "max-w-none rounded-none",
		};

		return [
			"relative z-10 flex max-h-[calc(100dvh-2rem)] w-full flex-col overflow-hidden rounded-lg border border-border bg-surface text-foreground shadow-xl animate-pop transition-[opacity,transform] duration-200 motion-reduce:transition-none motion-reduce:animate-none",
			sizeClasses[this.size()],
		].join(" ");
	});

	readonly headerClasses = computed(() => {
		const base = "flex items-start gap-3 px-6 py-5";
		return this.type() === "alert"
			? `${base} items-center`
			: base;
	});

	constructor() {
		effect(() => {
			if (!this.open()) {
				return;
			}
			const panel = this.panel()?.nativeElement;
			if (!panel) {
				return;
			}
			const focusable = this.getFocusableElements(panel);
			const target = focusable[0] ?? panel;
			target.focus({ preventScroll: true });
		});

		effect((onCleanup) => {
			if (!this.open()) {
				return;
			}
			const previouslyFocused =
				this.document.activeElement instanceof HTMLElement
					? this.document.activeElement
					: null;
			onCleanup(() => {
				if (previouslyFocused?.isConnected) {
					previouslyFocused.focus({ preventScroll: true });
				}
			});
		});
	}

	requestClose(): void {
		this.openChange.emit(false);
	}

	handleOverlayClick(event: MouseEvent): void {
		if (event.target !== event.currentTarget || !this.closeOnOverlay()) {
			return;
		}
		this.requestClose();
	}

	handleEscape(event: Event): void {
		if (!this.open() || !this.closeOnEscape()) {
			return;
		}
		event.preventDefault();
		this.requestClose();
	}

	handleKeydown(event: KeyboardEvent): void {
		if (event.key !== "Tab") {
			return;
		}
		const panel = this.panel()?.nativeElement;
		if (!panel) {
			return;
		}
		const focusable = this.getFocusableElements(panel);
		if (focusable.length === 0) {
			event.preventDefault();
			panel.focus({ preventScroll: true });
			return;
		}
		const first = focusable[0];
		const last = focusable[focusable.length - 1];
		const active = this.document.activeElement;
		if (event.shiftKey && (active === first || !panel.contains(active))) {
			event.preventDefault();
			last.focus({ preventScroll: true });
		} else if (!event.shiftKey && active === last) {
			event.preventDefault();
			first.focus({ preventScroll: true });
		}
	}

	private getFocusableElements(container: HTMLElement): HTMLElement[] {
		return Array.from(
			container.querySelectorAll<HTMLElement>(
				'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
			),
		).filter(
			(element) =>
				element.getAttribute("aria-hidden") !== "true" &&
				!element.hasAttribute("disabled") &&
				element !== container,
		);
	}

	protected focusHost(): void {
		this.host.nativeElement.focus?.();
	}
}
