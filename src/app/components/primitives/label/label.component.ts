import { NgTemplateOutlet } from "@angular/common";
import { Component, computed, input } from "@angular/core";

export type LabelSize = "sm" | "default" | "lg";

@Component({
	selector: "app-label",
	host: { class: "inline-flex" },
	imports: [NgTemplateOutlet],
	template: `
		@if (element() === "span") {
			<span [class]="labelClasses()">
				<ng-container [ngTemplateOutlet]="content" />
			</span>
		} @else {
			<label [for]="htmlFor() || null" [class]="labelClasses()">
				<ng-container [ngTemplateOutlet]="content" />
			</label>
		}

		<ng-template #content>
			<span>{{ children() }}</span>
			@if (required()) {
				<span [class]="requiredClasses()" aria-hidden="true">*</span>
			}
			@if (optional()) {
				<span [class]="optionalClasses()">(opcional)</span>
			}
			@if (withInfo()) {
				<span
					class="inline-flex shrink-0 items-center"
					role="img"
					[attr.aria-label]="'Mais informações: ' + children()"
				>
					<svg
						class="size-4"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.8"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<circle cx="12" cy="12" r="9" />
						<path d="M12 11v5" />
						<path d="M12 8h.01" />
					</svg>
				</span>
			}
		</ng-template>
	`,
})
export class LabelComponent {
	readonly htmlFor = input<string>("");
	readonly required = input<boolean>(false);
	readonly optional = input<boolean>(false);
	readonly withInfo = input<boolean>(false);
	readonly size = input<LabelSize>("default");
	readonly children = input<string>("");
	readonly disabled = input<boolean>(false);
	readonly element = input<"label" | "span">("label", { alias: "as" });

	readonly labelClasses = computed(() => {
		const sizeClasses: Record<LabelSize, string> = {
			sm: "text-[13px]",
			default: "text-sm",
			lg: "text-base",
		};
		const colorClasses = this.disabled()
			? "text-neutral-500"
			: "text-foreground";

		return [
			"inline-flex items-center gap-1 font-semibold leading-tight transition-colors duration-100",
			sizeClasses[this.size()],
			colorClasses,
		].join(" ");
	});

	readonly requiredClasses = computed(() => {
		return this.disabled()
			? "text-neutral-400"
			: "text-danger";
	});

	readonly optionalClasses = computed(() => {
		return "font-normal text-neutral-500";
	});
}
