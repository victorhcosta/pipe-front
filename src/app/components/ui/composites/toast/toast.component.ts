import { Component, computed, input, output } from "@angular/core";
import { MatCardModule } from "@angular/material/card";

export type ToastIntent = "success" | "info" | "warning" | "danger" | "neutral";
export type ToastPosition = "top-right" | "top-left" | "bottom-right" | "bottom-left";
export type ToastLayout = "title" | "title + description" | "with action" | "with close";

@Component({
	selector: "app-toast",
	imports: [MatCardModule],
	host: { "(document:keydown.escape)": "handleEscape($event)" },
	template: `
		<div [class]="positionClasses()" [attr.role]="role()" [attr.aria-live]="role() === 'alert' ? 'assertive' : 'polite'">
			<mat-card [class]="cardClasses()">
				<div class="flex items-start gap-3 p-4">
					<span [class]="iconClasses()" aria-hidden="true">{{ icon() }}</span>
					<div class="min-w-0 flex-1">
						<p class="text-sm font-semibold text-foreground">{{ title() }}</p>
						@if (description() && layout() !== "title") {
							<p class="mt-0.5 text-[13px] text-muted">{{ description() }}</p>
						}
					</div>
					<button type="button" class="rounded-md px-2 py-1 text-xs font-semibold text-primary transition-colors duration-150 hover:bg-emerald-50 motion-reduce:transition-none" (click)="actionClick.emit(); onDismiss.emit()">
						{{ actionLabel() }}
					</button>
					@if (dismissible()) {
						<button type="button" class="rounded-md p-1 text-muted transition-colors duration-150 hover:bg-neutral-100 motion-reduce:transition-none" aria-label="Dismiss" (click)="onDismiss.emit()">
							<span aria-hidden="true">×</span>
						</button>
					}
				</div>
			</mat-card>
		</div>
	`,
})
export class ToastComponent {
	readonly intent = input<ToastIntent>("success");
	readonly layout = input<ToastLayout>("title + description");
	readonly title = input<string>("");
	readonly description = input<string>("");
	readonly actionLabel = input<string>("");
	readonly dismissible = input<boolean>(true);
	readonly duration = input<number>(5000);
	readonly pauseOnHover = input<boolean>(true);
	readonly position = input<ToastPosition>("bottom-right");
	readonly viewport = input<"desktop" | "mobile">("desktop");
	readonly maxVisible = input<number>(3);
	readonly role = input<"status" | "alert">("status");
	readonly onDismiss = output<void>();
	readonly actionClick = output<void>();

	readonly icon = computed(() => ({ success: "✓", info: "i", warning: "!", danger: "✕", neutral: "•" })[this.intent()]);
	readonly positionClasses = computed(() => {
		if (this.viewport() === "mobile") return "fixed inset-x-0 top-0 z-50 p-3 pt-[max(12px,env(safe-area-inset-top))]";
		const positions: Record<ToastPosition, string> = {
			"top-right": "fixed right-4 top-4 z-50",
			"top-left": "fixed left-4 top-4 z-50",
			"bottom-right": "fixed bottom-4 right-4 z-50",
			"bottom-left": "fixed bottom-4 left-4 z-50",
		};
		return positions[this.position()];
	});
	readonly cardClasses = computed(() => {
		const accents: Record<ToastIntent, string> = {
			success: "border-l-success",
			info: "border-l-info",
			warning: "border-l-warning",
			danger: "border-l-danger",
			neutral: "border-l-neutral-500",
		};
		return `w-[min(360px,calc(100vw-2rem))] border-l-4 ${accents[this.intent()]} transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0`;
	});
	readonly iconClasses = computed(() => {
		const colors: Record<ToastIntent, string> = {
			success: "text-success",
			info: "text-info",
			warning: "text-warning",
			danger: "text-danger",
			neutral: "text-muted",
		};
		return `mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold ${colors[this.intent()]}`;
	});

	handleEscape(event: Event): void { if (this.dismissible()) { event.preventDefault(); this.onDismiss.emit(); } }
}
