import { Component, computed, input } from "@angular/core";
import { MatProgressBarModule } from "@angular/material/progress-bar";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";

export type ProgressType = "linear" | "circular";
export type ProgressSize = "sm" | "default" | "lg";
export type ProgressStatus = "in-progress" | "success" | "warning" | "danger";

@Component({
	selector: "app-progress",
	imports: [MatProgressBarModule, MatProgressSpinnerModule],
	host: { class: "block" },
	template: `
		<div [class]="wrapperClasses()">
			@if (showHeader()) {
				<div class="mb-1.5 flex items-center justify-between gap-3 text-sm">
					@if (label() && showLabel()) {
						<span class="font-semibold text-foreground">{{ label() }}</span>
					} @else {
						<span></span>
					}
					@if (showValue() && !indeterminate()) {
						<span class="font-mono text-xs text-muted">{{ displayValue() }}</span>
					}
				</div>
			}

			@if (type() === "circular") {
				<mat-progress-spinner
					[class]="statusClasses()"
					[mode]="indeterminate() ? 'indeterminate' : 'determinate'"
					[value]="percent()"
					[diameter]="diameter()"
					[attr.aria-label]="ariaLabel() || label() || 'Progress'"
				/>
			} @else {
				<mat-progress-bar
					class="overflow-hidden rounded-full"
					[mode]="indeterminate() ? 'indeterminate' : 'determinate'"
					[value]="percent()"
					[attr.aria-label]="ariaLabel() || label() || 'Progress'"
					[class]="statusClasses()"
				/>
			}
		</div>
	`,
})
export class ProgressComponent {
	readonly type = input<ProgressType>("linear");
	readonly size = input<ProgressSize>("default");
	readonly value = input<number>(0);
	readonly max = input<number>(100);
	readonly indeterminate = input<boolean>(false);
	readonly status = input<ProgressStatus>("in-progress");
	readonly label = input<string>("");
	readonly showLabel = input<boolean>(true);
	readonly showValue = input<boolean>(true);
	readonly formatValue = input<((value: number, max: number) => string) | null>(null);
	readonly ariaLabel = input<string>("");

	readonly percent = computed(() => {
		const max = this.max() || 1;
		return Math.min(100, Math.max(0, (this.value() / max) * 100));
	});

	readonly displayValue = computed(() => {
		const formatter = this.formatValue();
		return formatter ? formatter(this.value(), this.max()) : `${Math.round(this.percent())}%`;
	});

	readonly showHeader = computed(() => (this.showLabel() && !!this.label()) || this.showValue());
	readonly diameter = computed(() => ({ sm: 48, default: 72, lg: 96 })[this.size()]);

	readonly wrapperClasses = computed(() =>
		this.type() === "circular" ? "inline-flex flex-col items-center" : "w-full",
	);

	readonly statusClasses = computed(() => {
		const color: Record<ProgressStatus, string> = {
			"in-progress": "text-primary",
			success: "text-success",
			warning: "text-warning",
			danger: "text-danger",
		};
		return `${color[this.status()]} transition-all duration-200 ease-out motion-reduce:transition-none`;
	});
}
