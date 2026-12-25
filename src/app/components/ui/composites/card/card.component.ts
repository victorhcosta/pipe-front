import { Component, computed, input } from "@angular/core";
import { MatCardModule } from "@angular/material/card";

export type CardType = "default" | "elevated" | "outlined" | "media" | "interactive";
export type CardSize = "sm" | "default" | "lg";

@Component({
	selector: "app-card",
	imports: [MatCardModule],
	host: { class: "block" },
	template: `
		<mat-card [class]="classes()" [attr.aria-current]="selected() ? 'true' : null">
			@if (media() || type() === "media") {
				<div class="overflow-hidden rounded-t-lg"><ng-content select="[media]" /></div>
			}
			<div class="flex flex-col gap-1">
				@if (title()) { <h3 class="font-display text-lg font-semibold text-foreground">{{ title() }}</h3> }
				@if (description()) { <p class="text-sm text-muted">{{ description() }}</p> }
				<ng-content select="[header]" />
			</div>
			<mat-card-content class="mt-3 text-sm text-foreground"><ng-content /></mat-card-content>
			<div class="mt-2 flex items-center justify-end gap-2"><ng-content select="[footer]" /></div>
		</mat-card>
	`,
})
export class CardComponent {
	readonly type = input<CardType>("default");
	readonly size = input<CardSize>("default");
	readonly interactive = input<boolean>(false);
	readonly selected = input<boolean>(false);
	readonly disabled = input<boolean>(false);
	readonly element = input<"article" | "div" | "a" | "button">("div", { alias: "as" });
	readonly href = input<string>("");
	readonly title = input<string>("");
	readonly description = input<string>("");
	readonly media = input<string>("");

	readonly classes = computed(() => {
		const paddings: Record<CardSize, string> = { sm: "p-3.5", default: "p-5", lg: "p-7" };
		const types: Record<CardType, string> = {
			default: "border border-border bg-surface shadow-sm",
			elevated: "border border-transparent bg-surface shadow-lg",
			outlined: "border border-border bg-surface shadow-none",
			media: "border border-border bg-surface shadow-sm overflow-hidden",
			interactive: "border border-border bg-surface shadow-sm cursor-pointer hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
		};
		return [
			"block rounded-lg transition-all duration-150 ease-out motion-reduce:transition-none active:translate-y-0 motion-reduce:hover:translate-y-0",
			paddings[this.size()],
			types[this.type()],
			this.interactive() ? "cursor-pointer hover:shadow-md hover:-translate-y-0.5" : "",
			this.selected() ? "border-primary ring-1 ring-primary" : "",
			this.disabled() ? "pointer-events-none opacity-60" : "",
		].filter(Boolean).join(" ");
	});
}
