import { Component, computed, input } from "@angular/core";

export type TimelineOrientation = "vertical" | "horizontal";
export type TimelineSize = "default" | "sm";
export type TimelineState = "complete" | "active" | "upcoming" | "error";
export interface TimelineItem { title: string; state?: TimelineState; status?: string; timestamp?: string; description?: string; icon?: string }

@Component({
	selector: "app-timeline",
	host: { class: "block" },
	template: `
		<ol [attr.aria-label]="ariaLabel()" [class]="listClasses()">
			@for (item of items(); track item.title; let last = $last) {
				<li [class]="itemClasses()" [attr.aria-current]="itemState(item) === 'active' ? 'step' : null">
					<div class="flex items-start gap-3" [class.flex-col]="orientation() === 'horizontal'">
						<div class="relative flex flex-col items-center">
							<span [class]="markerClasses(item)" aria-hidden="true">
								@if (itemState(item) === "complete") { ✓ } @else if (itemState(item) === "error") { ! } @else if (item.icon) { {{ item.icon }} }
							</span>
							@if (!last) { <span [class]="connectorClasses(item)" aria-hidden="true"></span> }
						</div>
						<div class="min-w-0 flex-1 pb-1">
							<div class="flex flex-wrap items-baseline gap-2">
								<h3 class="text-sm font-semibold text-foreground">{{ item.title }}</h3>
								@if (item.timestamp) { <time class="text-xs text-muted">{{ item.timestamp }}</time> }
							</div>
							<p [class]="statusClasses(item)">{{ statusText(item) }}</p>
							@if (item.description) { <p class="mt-1 text-xs leading-5 text-muted">{{ item.description }}</p> }
						</div>
					</div>
				</li>
			}
		</ol>
	`,
})
export class TimelineComponent {
	readonly orientation = input<TimelineOrientation>("vertical");
	readonly size = input<TimelineSize>("default");
	readonly state = input<TimelineState>("upcoming");
	readonly items = input<TimelineItem[]>([]);
	readonly ariaLabel = input<string>("Timeline");

	readonly listClasses = computed(() => this.orientation() === "horizontal" ? "flex w-full gap-4" : "flex flex-col gap-1");
	readonly itemClasses = computed(() => this.orientation() === "horizontal" ? "flex-1" : "");
	itemState(item: TimelineItem): TimelineState { return item.state ?? this.state(); }
	statusText(item: TimelineItem): string {
		const defaults: Record<TimelineState, string> = { complete: "Concluído", active: "Em andamento", upcoming: "Pendente", error: "Erro" };
		return item.status ?? defaults[this.itemState(item)];
	}
	markerClasses(item: TimelineItem): string {
		const state = this.itemState(item);
		const base = "relative z-10 inline-flex shrink-0 items-center justify-center rounded-full text-[10px] font-bold transition-all duration-200 motion-reduce:transition-none";
		const size = this.size() === "sm" ? "size-5" : "size-6";
		const tone: Record<TimelineState, string> = {
			complete: "bg-primary text-primary-foreground",
			active: "border-2 border-primary bg-surface text-primary animate-pulse motion-reduce:animate-none",
			upcoming: "border border-border bg-surface text-muted",
			error: "bg-danger text-white",
		};
		return `${base} ${size} ${tone[state]}`;
	}
	connectorClasses(item: TimelineItem): string {
		const color = this.itemState(item) === "complete" ? "bg-primary" : "bg-border";
		return this.orientation() === "horizontal" ? `absolute left-1/2 top-1/2 hidden h-0.5 w-full sm:block ${color}` : `${color} mt-1 h-full min-h-6 w-0.5 flex-1`;
	}
	statusClasses(item: TimelineItem): string {
		const state = this.itemState(item);
		const tone = state === "complete" ? "text-success-text" : state === "error" ? "text-danger-text" : state === "active" ? "text-primary" : "text-muted";
		return `text-xs font-semibold ${tone}`;
	}
}
