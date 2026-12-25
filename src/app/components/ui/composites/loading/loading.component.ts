import { Component, computed, input } from "@angular/core";
import { MatProgressBarModule } from "@angular/material/progress-bar";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";

export type LoadingType = "overlay" | "inline" | "spinner";
export type LoadingSize = "sm" | "m" | "l" | "xl";

@Component({
	selector: "app-loading",
	imports: [MatProgressBarModule, MatProgressSpinnerModule],
	host: { class: "block" },
	template: `
		@if (type() === "overlay") {
			<div role="status" aria-live="polite" [class]="overlayClasses()" [attr.aria-busy]="true">
				<div class="flex flex-col items-center gap-4 rounded-lg bg-neutral-950/80 px-8 py-6 text-neutral-50 animate-pop motion-reduce:animate-none">
					<span class="size-10 animate-pulse rounded-full border-4 border-neutral-50/30 border-t-neutral-50" aria-hidden="true"></span>
					@if (showLabel()) { <p class="text-sm font-medium">{{ label() }}</p> }
				</div>
			</div>
		} @else if (type() === "inline") {
			<div role="status" aria-live="polite" class="inline-flex items-center gap-3 text-sm text-muted" [attr.aria-busy]="true">
				<mat-progress-spinner mode="indeterminate" [diameter]="24" />
				@if (showLabel()) { <span>{{ label() }}</span> }
			</div>
		} @else {
			<div role="status" aria-live="polite" class="inline-flex flex-col items-center gap-2 text-xs text-muted" [attr.aria-busy]="true">
				<mat-progress-spinner mode="indeterminate" [diameter]="sizeValue()" />
				@if (showLabel()) { <span>{{ label() }}</span> }
			</div>
		}
		@if (progress() !== null && progress() !== undefined) {
			<mat-progress-bar mode="determinate" [value]="progress() ?? 0" class="mt-2" />
		}
	`,
})
export class LoadingComponent {
	readonly type = input<LoadingType>("overlay");
	readonly size = input<LoadingSize>("m");
	readonly label = input<string>("Carregando...");
	readonly showLabel = input<boolean>(true);
	readonly progress = input<number | null>(null);
	readonly blocking = input<boolean>(true);

	readonly sizeValue = computed(() => ({ sm: 32, m: 48, l: 64, xl: 96 })[this.size()]);
	readonly overlayClasses = computed(() => this.blocking() ? "fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/50" : "pointer-events-none flex items-center justify-center");
}
