import { Component, computed, input, linkedSignal, output } from "@angular/core";

export interface TourStep { target: string; title: string; body: string }
export type TourPlacement = "top" | "bottom" | "left" | "right";

@Component({
	selector: "app-tour",
	host: { class: "block", "(document:keydown.escape)": "skip()" },
	template: `
		@if (open() && current()) {
			<div class="fixed inset-0 z-50" role="dialog" aria-modal="true" [attr.aria-label]="current()!.title">
				<div class="absolute inset-0 bg-neutral-950/55" aria-hidden="true"></div>
				<div class="absolute left-1/2 top-1/2 h-32 w-56 -translate-x-1/2 -translate-y-1/2 rounded-md outline-2 outline-offset-4 outline-primary transition-all duration-300 motion-reduce:transition-none" aria-hidden="true"></div>
				<div [class]="cardClasses()" class="animate-pop motion-reduce:animate-none">
					<div class="mb-2 flex items-center justify-between gap-2">
						<h2 class="text-sm font-bold text-foreground">{{ current()!.title }}</h2>
						<span class="text-xs text-muted">{{ stepIndex() + 1 }} / {{ steps().length }}</span>
					</div>
					<p class="text-[13px] leading-5 text-muted">{{ current()!.body }}</p>
					@if (showProgress()) {
						<div class="mt-3 flex items-center gap-1.5">
							@for (step of steps(); track step.title; let index = $index) {
								<span class="h-2 rounded-full transition-all duration-200 motion-reduce:transition-none" [class.w-5]="index === stepIndex()" [class.w-2]="index !== stepIndex()" [class.bg-primary]="index === stepIndex()" [class.bg-neutral-300]="index !== stepIndex()"></span>
							}
						</div>
					}
					<div class="mt-4 flex items-center justify-between">
						<button type="button" class="text-xs font-semibold text-muted transition-colors duration-150 hover:text-foreground motion-reduce:transition-none" (click)="skip()">Skip</button>
						<div class="flex items-center gap-2">
							@if (stepIndex() > 0) {
								<button type="button" class="rounded-md border border-accent px-3 py-1.5 text-xs font-semibold text-accent transition-all duration-150 hover:bg-violet-50 active:scale-[0.98] motion-reduce:transition-none" (click)="prev()">Prev</button>
							}
							<button type="button" class="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground transition-all duration-150 hover:bg-primary-hover active:scale-[0.98] motion-reduce:transition-none" (click)="advance()">{{ advanceLabel() }}</button>
						</div>
					</div>
				</div>
			</div>
		}
	`,
})
export class TourComponent {
	readonly steps = input<TourStep[]>([]);
	readonly currentStep = input<number>(0);
	readonly placement = input<TourPlacement>("top");
	readonly size = input<"default" | "sm">("default");
	readonly ctaLabel = input<string>("Next");
	readonly showProgress = input<boolean>(true);
	readonly open = input<boolean>(false);
	readonly onFinish = output<void>();
	readonly onSkip = output<void>();
	readonly onStepChange = output<number>();

	readonly stepIndex = linkedSignal(() => this.currentStep());
	readonly current = computed(() => this.steps()[this.stepIndex()] ?? null);
	readonly isLast = computed(() => this.stepIndex() >= this.steps().length - 1);
	readonly advanceLabel = computed(() => this.isLast() ? "Concluir" : this.ctaLabel());
	readonly cardClasses = computed(() => {
		const widths = this.size() === "sm" ? "max-w-[min(240px,calc(100vw-2rem))]" : "max-w-[min(320px,calc(100vw-2rem))]";
		const position: Record<TourPlacement, string> = {
			top: "absolute left-1/2 top-[calc(50%-16rem)] -translate-x-1/2",
			bottom: "absolute left-1/2 top-[calc(50%+10rem)] -translate-x-1/2",
			left: "absolute left-4 top-1/2 -translate-y-1/2",
			right: "absolute right-4 top-1/2 -translate-y-1/2",
		};
		return `w-full ${widths} ${position[this.placement()]} rounded-lg border border-border bg-surface p-4 shadow-2xl transition-all duration-200 motion-reduce:transition-none`;
	});

	prev(): void { const next = Math.max(0, this.stepIndex() - 1); this.stepIndex.set(next); this.onStepChange.emit(next); }
	advance(): void { if (this.isLast()) { this.onFinish.emit(); return; } const next = this.stepIndex() + 1; this.stepIndex.set(next); this.onStepChange.emit(next); }
	skip(): void { if (this.open()) this.onSkip.emit(); }
}
