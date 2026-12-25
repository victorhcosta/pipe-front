import { Component, computed, input, output, signal } from "@angular/core";

export interface CarouselSlide { title: string; description?: string }
export type CarouselType = "single" | "multi-item";
export type CarouselControls = "arrows" | "dots" | "both" | "none";

@Component({
	selector: "app-carousel",
	host: { class: "block" },
	template: `
		<section role="region" [attr.aria-label]="label()" [attr.aria-roledescription]="'carousel'" class="relative overflow-hidden rounded-lg border border-border bg-surface p-4">
			<div class="overflow-hidden">
				<div class="flex transition-transform duration-300 ease-out motion-reduce:transition-none" [style.transform]="'translateX(-' + activeIndex() * (100 / visibleCount()) + '%)'">
					@for (slide of slides(); track slide.title; let index = $index) {
						<div class="shrink-0 px-2" [style.flex-basis.%]="100 / visibleCount()" [attr.aria-hidden]="index !== activeIndex()" [attr.aria-label]="(index + 1) + ' of ' + slides().length">
							<div class="rounded-md border border-border bg-background p-5 transition-shadow duration-200 hover:shadow-md motion-reduce:transition-none">
								<h3 class="font-display text-base font-semibold text-foreground">{{ slide.title }}</h3>
								@if (slide.description) { <p class="mt-1 text-sm text-muted">{{ slide.description }}</p> }
							</div>
						</div>
					}
				</div>
			</div>
			@if (controls() === "arrows" || controls() === "both" || controls() === "dots" || showPositionLabel()) {
				<div class="mt-4 flex items-center justify-between gap-3">
					<div class="flex items-center gap-2">
						@if (controls() === "arrows" || controls() === "both") {
							<button type="button" class="size-8 rounded-md border border-border transition-all duration-150 hover:bg-neutral-100 active:scale-95 motion-reduce:transition-none" aria-label="Previous slide" (click)="prev()">←</button>
							<button type="button" class="size-8 rounded-md border border-border transition-all duration-150 hover:bg-neutral-100 active:scale-95 motion-reduce:transition-none" aria-label="Next slide" (click)="next()">→</button>
						}
						@if (controls() === "dots" || controls() === "both") {
							<div class="flex items-center gap-1">
								@for (slide of slides(); track slide.title; let index = $index) {
									<button type="button" class="size-2 rounded-full transition-colors duration-150 motion-reduce:transition-none" [class.bg-primary]="index === activeIndex()" [class.bg-neutral-300]="index !== activeIndex()" [attr.aria-label]="'Go to slide ' + (index + 1)" [attr.aria-current]="index === activeIndex() ? 'true' : null" (click)="goTo(index)"></button>
								}
							</div>
						}
					</div>
					@if (showPositionLabel()) { <span class="ml-auto text-xs text-muted">{{ activeIndex() + 1 }} of {{ slides().length }}</span> }
				</div>
			}
		</section>
	`,
})
export class CarouselComponent {
	readonly type = input<CarouselType>("single");
	readonly controls = input<CarouselControls>("both");
	readonly slidesPerView = input<number>(1);
	readonly loop = input<boolean>(false);
	readonly autoplay = input<boolean>(false);
	readonly interval = input<number>(5000);
	readonly pauseOnHover = input<boolean>(true);
	readonly pauseOnFocus = input<boolean>(true);
	readonly showPositionLabel = input<boolean>(false);
	readonly label = input<string>("Carousel");
	readonly slides = input<CarouselSlide[]>([]);
	readonly onSlideChange = output<number>();

	readonly activeIndex = signal(0);
	readonly visibleCount = computed(() => Math.max(1, this.type() === "multi-item" ? this.slidesPerView() : 1));

	next(): void { this.goTo(this.activeIndex() + 1); }
	prev(): void { this.goTo(this.activeIndex() - 1); }
	goTo(index: number): void {
		const total = this.slides().length;
		if (!total) return;
		let nextIndex = index;
		if (this.loop()) nextIndex = (index + total) % total;
		else nextIndex = Math.min(Math.max(index, 0), Math.max(0, total - this.visibleCount()));
		this.activeIndex.set(nextIndex);
		this.onSlideChange.emit(nextIndex);
	}
}
