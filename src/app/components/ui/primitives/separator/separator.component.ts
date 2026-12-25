import { Component, computed, input } from "@angular/core";
import { MatDividerModule } from "@angular/material/divider";

export type SeparatorOrientation = "horizontal" | "vertical";
export type SeparatorAppearance = "subtle" | "default" | "strong";
export type SeparatorType = "line" | "labeled";
export type SeparatorSize = "sm" | "default" | "lg";

@Component({
	selector: "app-separator",
	imports: [MatDividerModule],
	host: { class: "block" },
	template: `
		@if (type() === "labeled") {
			<div
				[class]="labeledClasses()"
				[attr.aria-hidden]="decorative() ? 'true' : null"
				[attr.role]="decorative() ? null : 'separator'"
			>
				<mat-divider class="flex-1" />
				<span class="whitespace-nowrap px-3 text-xs font-semibold uppercase tracking-wide text-muted">{{ label() }}</span>
				<mat-divider class="flex-1" />
			</div>
		} @else {
			<div
				[class]="wrapperClasses()"
				[attr.aria-hidden]="decorative() ? 'true' : null"
				[attr.role]="decorative() ? null : 'separator'"
				[attr.aria-orientation]="!decorative() ? orientation() : null"
			>
				<mat-divider [vertical]="orientation() === 'vertical'" [class]="dividerClasses()" />
			</div>
		}
	`,
})
export class SeparatorComponent {
	readonly orientation = input<SeparatorOrientation>("horizontal");
	readonly appearance = input<SeparatorAppearance>("default");
	readonly type = input<SeparatorType>("line");
	readonly label = input<string>("");
	readonly size = input<SeparatorSize>("default");
	readonly decorative = input<boolean>(true);

	readonly wrapperClasses = computed(() => {
		const spacing: Record<SeparatorSize, string> = {
			sm: this.orientation() === "horizontal" ? "py-2" : "px-2",
			default: this.orientation() === "horizontal" ? "py-4" : "px-4",
			lg: this.orientation() === "horizontal" ? "py-6" : "px-6",
		};
		return this.orientation() === "vertical" ? `inline-flex h-full min-h-6 ${spacing[this.size()]}` : `w-full ${spacing[this.size()]}`;
	});
	readonly labeledClasses = computed(() => {
		const spacing: Record<SeparatorSize, string> = { sm: "py-2", default: "py-4", lg: "py-6" };
		return `flex w-full items-center ${spacing[this.size()]}`;
	});
	readonly dividerClasses = computed(() => {
		const weights: Record<SeparatorAppearance, string> = {
			subtle: "opacity-60",
			default: "opacity-100",
			strong: "[--mat-divider-width:2px]",
		};
		return `${weights[this.appearance()]} transition-opacity duration-150 motion-reduce:transition-none`;
	});
}
