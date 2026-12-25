import { Component, computed, input, output } from "@angular/core";

export type CalloutType = "info" | "success" | "warning" | "danger";
export type CalloutSize = "default" | "sm";
export type CalloutRole = "status" | "alert" | "region";

const CALLOUT_TYPE_CLASSES: Record<
	CalloutType,
	{ container: string; icon: string; title: string; body: string }
> = {
	info: {
		container: "border-sky-200 bg-sky-100",
		icon: "text-sky-600",
		title: "text-sky-900",
		body: "text-sky-800",
	},
	success: {
		container: "border-green-200 bg-green-100",
		icon: "text-green-600",
		title: "text-green-900",
		body: "text-green-800",
	},
	warning: {
		container: "border-amber-200 bg-amber-100",
		icon: "text-amber-600",
		title: "text-amber-900",
		body: "text-amber-800",
	},
	danger: {
		container: "border-red-200 bg-red-100",
		icon: "text-red-600",
		title: "text-red-900",
		body: "text-red-800",
	},
};

const CALLOUT_TYPE_ICONS: Record<CalloutType, string> = {
	info: "i",
	success: "✓",
	warning: "!",
	danger: "✕",
};

@Component({
	selector: "app-callout",
	template: `
		<div [attr.role]="resolvedRole()" [class]="containerClasses()">
			<span aria-hidden="true" [class]="iconClasses()">
				{{ iconGlyph() }}
			</span>

			<div class="min-w-0 flex-1">
				@if (title()) {
					<p [class]="titleClasses()">{{ title() }}</p>
				}
				@if (body()) {
					<p [class]="bodyClasses()">{{ body() }}</p>
				}
			</div>

			@if (dismissible()) {
				<button
					type="button"
					[attr.aria-label]="dismissLabel()"
					[class]="dismissClasses()"
					(click)="dismiss()"
				>
					<span aria-hidden="true">×</span>
				</button>
			}
		</div>
	`,
})
export class CalloutComponent {
	readonly type = input<CalloutType>("info");
	readonly size = input<CalloutSize>("default");
	readonly title = input<string>("");
	readonly body = input<string>("");
	readonly dismissible = input<boolean>(false);
	readonly role = input<CalloutRole>("status");
	readonly onDismiss = output<void>();

	readonly resolvedRole = computed<CalloutRole>(() => {
		if (this.type() === "danger") {
			return "alert";
		}
		if (this.role() === "alert") {
			return "status";
		}
		return this.role();
	});

	readonly iconGlyph = computed(() => CALLOUT_TYPE_ICONS[this.type()]);

	readonly dismissLabel = computed(() => {
		const labels: Record<CalloutType, string> = {
			info: "Dismiss info message",
			success: "Dismiss success message",
			warning: "Dismiss warning",
			danger: "Dismiss error message",
		};
		return labels[this.type()];
	});

	readonly containerClasses = computed(() => {
		const typeClasses = CALLOUT_TYPE_CLASSES[this.type()];
		const padding = this.size() === "sm" ? "gap-2 px-3 py-2" : "gap-3 px-4 py-3";
		return [
			"flex w-full items-start rounded-md border text-left animate-enter transition-all duration-150 ease-out hover:shadow-sm motion-reduce:transition-none motion-reduce:animate-none",
			typeClasses.container,
			padding,
		].join(" ");
	});

	readonly iconClasses = computed(() => {
		const sizeClasses =
			this.size() === "sm" ? "size-4 text-[11px]" : "size-[18px] text-xs";
		return [
			"mt-0.5 inline-flex flex-shrink-0 items-center justify-center rounded-full border border-current font-bold leading-none",
			sizeClasses,
			CALLOUT_TYPE_CLASSES[this.type()].icon,
		].join(" ");
	});

	readonly titleClasses = computed(() => {
		const typeClasses = CALLOUT_TYPE_CLASSES[this.type()];
		const sizeClasses = this.size() === "sm" ? "text-[13px]" : "text-sm";
		return ["font-bold", sizeClasses, typeClasses.title].join(" ");
	});

	readonly bodyClasses = computed(() => {
		const typeClasses = CALLOUT_TYPE_CLASSES[this.type()];
		const sizeClasses = this.size() === "sm" ? "text-xs" : "text-[13px]";
		return ["leading-relaxed", sizeClasses, typeClasses.body].join(" ");
	});

	readonly dismissClasses = computed(() => {
		const sizeClasses = this.size() === "sm" ? "size-6 text-sm" : "size-7 text-base";
		return [
			"inline-flex flex-shrink-0 items-center justify-center rounded-md transition-all duration-150 active:scale-90 hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none",
			sizeClasses,
			CALLOUT_TYPE_CLASSES[this.type()].icon,
		].join(" ");
	});

	dismiss(): void {
		this.onDismiss.emit();
	}
}
