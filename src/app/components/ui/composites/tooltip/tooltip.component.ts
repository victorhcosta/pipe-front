import { Component, computed, input } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatTooltipModule } from "@angular/material/tooltip";

@Component({
	selector: "app-tooltip",
	imports: [MatTooltipModule, MatButtonModule],
	host: { class: "inline-block" },
	template: `
		<button
			mat-button
			type="button"
			[matTooltip]="content()"
			[matTooltipPosition]="materialPosition()"
			[matTooltipDisabled]="disabled()"
			[matTooltipShowDelay]="delay()"
			[matTooltipHideDelay]="delay()"
			[attr.aria-label]="label() || content()"
			class="rounded-md transition-transform duration-150 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
		>
			<ng-content>{{ label() || content() }}</ng-content>
		</button>
	`,
})
export class TooltipComponent {
	readonly content = input<string>("");
	readonly placement = input<"top" | "bottom" | "left" | "right">("top");
	readonly maxWidth = input<"auto" | number>("auto");
	readonly offset = input<number>(8);
	readonly delay = input<number>(200);
	readonly openOn = input<"hover" | "focus">("hover");
	readonly disabled = input<boolean>(false);
	readonly role = input<"tooltip">("tooltip");
	readonly label = input<string>("");
	readonly materialPosition = computed<"above" | "below" | "left" | "right">(() => {
		const map = { top: "above", bottom: "below", left: "left", right: "right" } as const;
		return map[this.placement()];
	});
}
