import { Component, computed, input, output } from "@angular/core";

export type StepsOrientation = "horizontal" | "vertical";
export type StepsType = "numbered" | "icon";
export type StepState = "complete" | "current" | "upcoming" | "error";
export interface StepItem { id: string; label: string; description?: string; state?: StepState; icon?: string }

@Component({
	selector: "app-steps",
	host: { class: "block" },
	template: `
		<ol [attr.aria-label]="ariaLabel()" [class]="listClasses()">
			@for (step of steps(); track step.id; let index = $index; let last = $last) {
				<li [class]="itemClasses()" [attr.aria-current]="stepState(step) === 'current' ? 'step' : null">
					<div class="flex items-center gap-2" [class.flex-col]="orientation() === 'vertical'">
						<button
							type="button"
							[class]="markerClasses(step)"
							[disabled]="!isInteractive(step)"
							[attr.aria-label]="step.label + ' — ' + stepState(step)"
							(click)="onStepClick.emit(step.id)"
						>
							@if (stepState(step) === "complete") {
								<span aria-hidden="true">✓</span>
							} @else if (type() === "icon" && step.icon) {
								<span aria-hidden="true">{{ step.icon }}</span>
							} @else {
								<span>{{ index + 1 }}</span>
							}
						</button>
						@if (!last) {
							<div [class]="connectorClasses(step)" aria-hidden="true"></div>
						}
					</div>
					<div class="min-w-0" [class.mt-1]="orientation() === 'vertical'">
						<p class="text-sm font-semibold text-foreground">{{ step.label }}</p>
						@if (step.description) { <p class="text-xs text-muted">{{ step.description }}</p> }
					</div>
				</li>
			}
		</ol>
	`,
})
export class StepsComponent {
	readonly orientation = input<StepsOrientation>("horizontal");
	readonly type = input<StepsType>("numbered");
	readonly steps = input<StepItem[]>([]);
	readonly state = input<StepState>("upcoming");
	readonly interactive = input<boolean>(false);
	readonly ariaLabel = input<string>("Progress");
	readonly onStepClick = output<string>();

	readonly listClasses = computed(() => this.orientation() === "horizontal" ? "flex w-full items-start gap-2" : "flex flex-col gap-4");
	readonly itemClasses = computed(() => this.orientation() === "horizontal" ? "flex min-w-24 flex-1 flex-col gap-1" : "flex flex-col gap-1");
	stepState(step: StepItem): StepState { return step.state ?? this.state(); }
	isInteractive(step: StepItem): boolean { return this.interactive() && this.stepState(step) === "complete"; }
	markerClasses(step: StepItem): string {
		const state = this.stepState(step);
		const tone: Record<StepState, string> = {
			complete: "border-primary bg-primary text-primary-foreground",
			current: "border-2 border-primary bg-surface text-primary",
			upcoming: "border border-border bg-neutral-100 text-muted",
			error: "border-danger bg-danger text-white",
		};
		return `inline-flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-all duration-200 motion-reduce:transition-none ${tone[state]} ${this.interactive() ? "cursor-pointer hover:scale-105 active:scale-95 motion-reduce:hover:scale-100" : "cursor-default"}`;
	}
	connectorClasses(step: StepItem): string {
		const state = this.stepState(step);
		const color = state === "complete" ? "bg-primary" : state === "error" ? "bg-danger" : "bg-border";
		return this.orientation() === "horizontal" ? `hidden h-0.5 flex-1 ${color} sm:block` : `ml-4 h-6 w-0.5 ${color}`;
	}
}
