import { Component, computed, input, output, signal } from "@angular/core";

export type BannerLayout = "image-right" | "image-left" | "image-background";
export type BannerSize = "sm" | "md" | "lg";
export type BannerState = "default" | "with-cta" | "dismissible" | "compact";

@Component({
	selector: "app-banner",
	host: { class: "block animate-enter" },
	template: `
		@if (!dismissed()) {
			<section [class]="containerClasses()" [attr.aria-live]="dismissible() ? 'polite' : null">
				@if (imageBackground() && imageSrc()) {
					<img [src]="imageSrc()" [alt]="imageAlt()" class="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
					<div class="absolute inset-0 bg-neutral-950/60" aria-hidden="true"></div>
				}
				<div class="relative z-10 flex flex-1 flex-col gap-2 p-4 sm:p-6" [class.text-white]="imageBackground()">
					@if (eyebrow()) { <span class="text-xs font-semibold uppercase tracking-wide text-primary" [class.text-primary-200]="imageBackground()">{{ eyebrow() }}</span> }
					<h2 [class]="headlineClasses()">{{ headline() }}</h2>
					@if (body()) { <p class="max-w-prose text-sm text-muted" [class.text-white/85]="imageBackground()">{{ body() }}</p> }
					<div class="mt-2 flex flex-wrap gap-2">
						@if (ctaLabel()) {
							<button type="button" class="rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all duration-150 hover:bg-primary-hover active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100" (click)="onCta.emit()">{{ ctaLabel() }}</button>
						}
						@if (state() === "with-cta" && secondaryCtaLabel()) {
							<button type="button" class="rounded-md border border-border bg-transparent px-4 py-2.5 text-sm font-semibold text-foreground transition-all duration-150 hover:bg-neutral-100 active:scale-[0.98] motion-reduce:transition-none" (click)="onSecondaryCta.emit()">{{ secondaryCtaLabel() }}</button>
						}
					</div>
				</div>
				@if (!imageBackground() && imageSrc() && state() !== "compact") {
					<div class="hidden sm:block overflow-hidden" [class]="imageClasses()">
						<img [src]="imageSrc()" [alt]="imageAlt()" class="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
					</div>
				}
				@if (dismissible() || state() === "dismissible") {
					<button type="button" class="absolute right-3 top-3 z-20 rounded-md p-1.5 text-muted transition-colors duration-150 hover:bg-neutral-100 hover:text-foreground motion-reduce:transition-none" aria-label="Dismiss announcement" (click)="dismiss()">
						<span aria-hidden="true">×</span>
					</button>
				}
			</section>
		}
	`,
})
export class BannerComponent {
	readonly layout = input<BannerLayout>("image-right");
	readonly size = input<BannerSize>("md");
	readonly state = input<BannerState>("default");
	readonly headline = input<string>("");
	readonly body = input<string>("");
	readonly eyebrow = input<string>("");
	readonly ctaLabel = input<string>("");
	readonly secondaryCtaLabel = input<string>("");
	readonly imageSrc = input<string>("");
	readonly imageAlt = input<string>("");
	readonly dismissible = input<boolean>(false);
	readonly onCta = output<void>();
	readonly onSecondaryCta = output<void>();
	readonly onDismiss = output<void>();

	readonly dismissed = signal(false);
	readonly imageBackground = computed(() => this.layout() === "image-background");
	readonly containerClasses = computed(() => {
		const sizes: Record<BannerSize, string> = { sm: "p-4", md: "p-6", lg: "p-8" };
		const layout = this.layout() === "image-left" ? "flex-row-reverse" : "flex-row";
		return `group relative flex min-h-[220px] items-stretch overflow-hidden rounded-md border border-border bg-surface shadow-sm transition-shadow duration-200 hover:shadow-md motion-reduce:transition-none ${layout} ${this.imageBackground() ? "text-white" : ""}`;
	});
	readonly headlineClasses = computed(() => {
		const sizes: Record<BannerSize, string> = { sm: "text-base", md: "text-xl", lg: "text-2xl" };
		return `${sizes[this.size()]} font-display font-semibold`;
	});
	readonly imageClasses = computed(() => ({ sm: "w-32", md: "w-48", lg: "w-60" })[this.size()]);
	dismiss(): void { this.dismissed.set(true); this.onDismiss.emit(); }
}
