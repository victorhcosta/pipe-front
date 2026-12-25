import { Component, computed, input } from "@angular/core";

export type SkeletonType = "text" | "circle" | "rect";
export type SkeletonAnimation = "shimmer" | "pulse" | "none";
export type SkeletonSize = "sm" | "default" | "lg";

const RADIUS_CLASSES: Record<string, string> = {
	"radius-sm": "rounded-sm",
	"radius-md": "rounded-md",
	"radius-lg": "rounded-lg",
	"radius-xl": "rounded-xl",
	"radius-full": "rounded-full",
};

@Component({
	selector: "app-skeleton",
	host: { class: "block" },
	template: `
		@if (lines() > 1) {
			<div class="flex w-full flex-col gap-2">
				@if (ariaLabel()) {
					<span class="sr-only" role="status">{{ ariaLabel() }}</span>
				}
				@for (line of lineItems(); track $index) {
					<div
						[class]="shapeClasses()"
						aria-hidden="true"
						[style.width]="lineWidth($index)"
						[style.height]="lineHeight()"
					></div>
				}
			</div>
		} @else {
			@if (ariaLabel()) {
				<span class="sr-only" role="status">{{ ariaLabel() }}</span>
			}
			@if (element() === "span") {
				<span
					[class]="shapeClasses()"
					aria-hidden="true"
					[style]="shapeStyle()"
				></span>
			} @else {
				<div
					[class]="shapeClasses()"
					aria-hidden="true"
					[style]="shapeStyle()"
				></div>
			}
		}
	`,
	styles: [
		`
			@keyframes skeleton-shimmer {
				0% {
					background-position: 200% 0;
				}
				100% {
					background-position: -200% 0;
				}
			}
		`,
	],
})
export class SkeletonComponent {
	readonly type = input<SkeletonType>("text");
	readonly animation = input<SkeletonAnimation>("shimmer");
	readonly width = input<number | "fill_container">("fill_container");
	readonly height = input<number | "variable" | null>(null);
	readonly radius = input<string>("radius-sm");
	readonly lines = input<number>(0);
	readonly ariaLabel = input<string>("Loading");
	readonly size = input<SkeletonSize>("default");
	readonly element = input<"div" | "span">("div", { alias: "as" });

	readonly lineItems = computed(() => {
		const count = Math.max(0, Math.floor(this.lines()));
		return Array.from({ length: count }, (_, index) => index);
	});

	readonly shapeClasses = computed(() => {
		const animationClasses: Record<SkeletonAnimation, string> = {
			shimmer:
				"bg-[linear-gradient(90deg,var(--color-neutral-200)_25%,var(--color-neutral-100)_50%,var(--color-neutral-200)_75%)] bg-[length:200%_100%] animate-[skeleton-shimmer_1.4s_linear_infinite] motion-reduce:animate-none motion-reduce:bg-none",
			pulse:
				"animate-pulse [animation-duration:1.4s] motion-reduce:animate-none",
			none: "",
		};

		const radiusClass =
			this.type() === "circle"
				? "rounded-full"
				: (RADIUS_CLASSES[this.radius()] ?? "rounded-sm");

		const widthClass =
			this.type() !== "circle" &&
			this.width() === "fill_container" &&
			this.lines() <= 1
				? "w-full"
				: "";

		return [
			"block bg-neutral-200",
			radiusClass,
			widthClass,
			animationClasses[this.animation()],
		]
			.filter(Boolean)
			.join(" ");
	});

	readonly lineHeight = computed(() => {
		const heights: Record<SkeletonSize, number> = {
			sm: 8,
			default: 12,
			lg: 16,
		};
		if (typeof this.height() === "number") return `${this.height()}px`;
		return `${heights[this.size()]}px`;
	});

	readonly shapeStyle = computed<Record<string, string>>(() => {
		const style: Record<string, string> = {};
		const heights: Record<SkeletonSize, number> = {
			sm: 8,
			default: 12,
			lg: 16,
		};
		const diameters: Record<SkeletonSize, number> = {
			sm: 32,
			default: 48,
			lg: 64,
		};

		if (this.type() === "circle") {
			const diameter =
				typeof this.height() === "number"
					? this.height()
					: diameters[this.size()];
			style["width"] = `${diameter as number}px`;
			style["height"] = `${diameter as number}px`;
			return style;
		}

		const height =
			typeof this.height() === "number"
				? this.height()
				: heights[this.size()];
		style["height"] = `${height as number}px`;

		if (typeof this.width() === "number") {
			style["width"] = `${this.width() as number}px`;
		}

		if (this.type() === "rect" && this.height() === "variable") {
			style["height"] = "auto";
		}
		return style;
	});

	lineWidth(index: number): string {
		if (typeof this.width() === "number") {
			return `${this.width() as number}px`;
		}
		const total = this.lineItems().length;
		if (index === total - 1 && total > 1) return "65%";
		if (index === 0) return "100%";
		return "85%";
	}
}
