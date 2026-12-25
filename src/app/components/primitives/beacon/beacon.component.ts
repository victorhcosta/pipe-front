import { Component, computed, input } from "@angular/core";

export type BeaconColor = "brand" | "success" | "warning" | "danger" | "neutral";
export type BeaconSize = "sm" | "md" | "lg";
export type BeaconState = "static" | "halo" | "pulse";

@Component({
	selector: "app-beacon",
	host: { class: "inline-flex" },
	template: `
		@if (!hidden()) {
			<span
				[class]="rootClasses()"
				[style.transform]="offsetTransform()"
				[attr.aria-hidden]="decorative() ? 'true' : null"
			>
				@if (state() !== "static") {
					<span
						[class]="ringClasses()"
						aria-hidden="true"
						[style.animation-duration.ms]="
							state() === 'pulse' ? pulseDuration() : null
						"
					></span>
				}
				<span [class]="dotClasses()" aria-hidden="true"></span>
				@if (!decorative() && label()) {
					<span class="sr-only">{{ label() }}</span>
				}
			</span>
		}
	`,
})
export class BeaconComponent {
	readonly color = input<BeaconColor>("brand");
	readonly size = input<BeaconSize>("md");
	readonly state = input<BeaconState>("static");
	readonly pulseDuration = input<number>(1600);
	readonly label = input<string>("");
	readonly hidden = input<boolean>(false);
	readonly offset = input<number>(-4);
	readonly decorative = input<boolean>(true);

	readonly dotColorClasses = computed(() => {
		const colorClasses: Record<BeaconColor, string> = {
			brand: "bg-primary",
			success: "bg-success",
			warning: "bg-warning",
			danger: "bg-danger",
			neutral: "bg-neutral-500",
		};
		return colorClasses[this.color()];
	});

	readonly dotSizeClasses = computed(() => {
		const sizeClasses: Record<BeaconSize, string> = {
			sm: "size-1.5",
			md: "size-2",
			lg: "size-2.5",
		};
		return sizeClasses[this.size()];
	});

	readonly rootClasses = computed(() => {
		return "pointer-events-none relative inline-flex size-5 select-none items-center justify-center";
	});

	readonly offsetTransform = computed(() => {
		const value = this.offset();
		return `translate(${value}px, ${value}px)`;
	});

	readonly dotClasses = computed(() => {
		return [
			"relative inline-block rounded-full shadow-sm transition-colors duration-150",
			this.dotSizeClasses(),
			this.dotColorClasses(),
		].join(" ");
	});

	readonly ringClasses = computed(() => {
		const base = "absolute rounded-full";
		if (this.state() === "pulse") {
			return [
				base,
				this.dotSizeClasses(),
				this.dotColorClasses(),
				"animate-ping opacity-60 motion-reduce:hidden",
			].join(" ");
		}
		return [base, "size-4 opacity-30", this.dotColorClasses()].join(" ");
	});
}
