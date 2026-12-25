import { Component, computed, input, signal } from "@angular/core";

export type ChartType = "bar" | "line" | "area";
export type ChartSize = "sm" | "md" | "lg";
export type ChartState = "default" | "loading" | "empty";
export type ChartColor = "primary" | "secondary" | "success" | "warning" | "danger";

@Component({
	selector: "app-chart",
	host: { class: "block animate-enter" },
	template: `
		<figure [class]="containerClasses()" [attr.aria-busy]="state() === 'loading'">
			<figcaption class="mb-3">
				<h3 class="font-display text-base font-semibold text-foreground">{{ title() }}</h3>
				@if (subtitle()) { <p class="text-xs text-muted">{{ subtitle() }}</p> }
			</figcaption>
			@if (state() === "loading") {
				<div class="space-y-2" aria-label="Loading chart">
					<div class="h-4 w-1/2 animate-pulse rounded bg-neutral-200 motion-reduce:animate-none"></div>
					<div class="h-24 animate-pulse rounded bg-neutral-200 motion-reduce:animate-none"></div>
				</div>
			} @else if (state() === "empty") {
				<p class="rounded-md border border-dashed border-border p-6 text-center text-sm text-muted">Nenhum dado disponível</p>
			} @else {
				<div class="relative" [class]="chartHeight()" tabindex="0" (keydown)="handleKeydown($event)">
					@if (type() === "bar") {
						<div class="flex h-full items-end gap-2 border-b border-l border-border pl-2">
							@for (value of data(); track $index; let index = $index) {
								<button type="button" class="relative flex-1 rounded-t-sm border-0 p-0 transition-all duration-500 hover:opacity-80 motion-reduce:transition-none" [class]="barColor()" [style.height.%]="barHeight(value)" [attr.aria-label]="labelAt(index) + ': ' + value" (mouseenter)="activeIndex.set(index)" (mouseleave)="activeIndex.set(null)" (focus)="activeIndex.set(index)" (blur)="activeIndex.set(null)">
									@if (activeIndex() === index && showTooltip()) {
										<span class="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-neutral-900 px-2 py-1 text-[10px] text-white">{{ labelAt(index) }} — {{ value }}</span>
									}
								</button>
							}
						</div>
					} @else {
						<svg viewBox="0 0 100 50" preserveAspectRatio="none" class="size-full" role="img" [attr.aria-label]="summaryText()">
							<path [attr.d]="areaPath()" [attr.fill]="type() === 'area' ? 'currentColor' : 'none'" [class]="barColor()" opacity="0.15" />
							<polyline [attr.points]="linePoints()" fill="none" stroke="currentColor" stroke-width="2" [class]="barColor()" vector-effect="non-scaling-stroke" />
						</svg>
					}
					@if (yAxisLabel()) { <span class="sr-only">{{ yAxisLabel() }}</span> }
				</div>
				<table class="sr-only">
					<caption>{{ summaryText() }}</caption>
					<tbody>
						@for (value of data(); track $index; let index = $index) {
							<tr><th scope="row">{{ labelAt(index) }}</th><td>{{ value }}</td></tr>
						}
					</tbody>
				</table>
			}
		</figure>
	`,
})
export class ChartComponent {
	readonly type = input<ChartType>("bar");
	readonly size = input<ChartSize>("md");
	readonly state = input<ChartState>("default");
	readonly title = input<string>("");
	readonly subtitle = input<string>("");
	readonly data = input<number[]>([]);
	readonly labels = input<string[]>([]);
	readonly yAxisLabel = input<string>("");
	readonly showTooltip = input<boolean>(true);
	readonly summary = input<string>("");
	readonly color = input<ChartColor>("primary");

	readonly activeIndex = signal<number | null>(null);
	readonly containerClasses = computed(() => ({
		sm: "w-[200px] rounded-md border border-border bg-surface p-3",
		md: "w-[300px] rounded-md border border-border bg-surface p-4",
		lg: "w-[440px] rounded-md border border-border bg-surface p-5",
	})[this.size()]);
	readonly chartHeight = computed(() => ({ sm: "h-20", md: "h-32", lg: "h-44" })[this.size()]);
	readonly barColor = computed(() => ({
		primary: "bg-primary text-primary",
		secondary: "bg-accent text-accent",
		success: "bg-success text-success",
		warning: "bg-warning text-warning",
		danger: "bg-danger text-danger",
	})[this.color()]);
	readonly maxValue = computed(() => Math.max(1, ...this.data()));
	readonly summaryText = computed(() => this.summary() || `${this.title()}: ${this.data().map((value, index) => `${this.labelAt(index)} ${value}`).join(", ")}`);
	readonly linePoints = computed(() => {
		const values = this.data();
		if (!values.length) return "";
		return values.map((value, index) => {
			const x = values.length === 1 ? 50 : (index / (values.length - 1)) * 100;
			const y = 50 - (value / this.maxValue()) * 45;
			return `${x},${y}`;
		}).join(" ");
	});
	readonly areaPath = computed(() => `M 0 50 L ${this.linePoints().replaceAll(" ", " L ")} L 100 50 Z`);

	labelAt(index: number): string { return this.labels()[index] ?? `Item ${index + 1}`; }
	barHeight(value: number): number { return Math.max(4, (value / this.maxValue()) * 100); }
	handleKeydown(event: KeyboardEvent): void {
		if (event.key === "ArrowRight") this.activeIndex.set(Math.min((this.activeIndex() ?? -1) + 1, this.data().length - 1));
		if (event.key === "ArrowLeft") this.activeIndex.set(Math.max((this.activeIndex() ?? 1) - 1, 0));
	}
}
