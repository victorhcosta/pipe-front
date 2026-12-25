import { Component, computed, input, output } from "@angular/core";
import { MatButtonToggleChange, MatButtonToggleModule } from "@angular/material/button-toggle";

export type ToggleType = "default" | "icon";
export type ToggleAppearance = "outline" | "solid" | "ghost";
export type ToggleSize = "sm" | "default" | "lg";

@Component({
	selector: "app-toggle",
	imports: [MatButtonToggleModule],
	host: { class: "inline-block" },
	template: `
		<mat-button-toggle
			[checked]="pressed()"
			[value]="value() || label()"
			[disabled]="disabled()"
			[class]="classes()"
			[attr.aria-label]="type() === 'icon' ? label() : null"
			[attr.aria-pressed]="pressed()"
			(change)="handleChange($event)"
		>
			@if (icon()) { <span class="mr-1.5 inline-flex" aria-hidden="true">★</span> }
			@if (type() !== "icon") { <span>{{ label() }}</span> }
		</mat-button-toggle>
	`,
})
export class ToggleComponent {
	readonly type = input<ToggleType>("default");
	readonly appearance = input<ToggleAppearance>("outline");
	readonly size = input<ToggleSize>("default");
	readonly pressed = input<boolean>(false);
	readonly defaultPressed = input<boolean>(false);
	readonly icon = input<string>("");
	readonly label = input<string>("");
	readonly value = input<string>("");
	readonly disabled = input<boolean>(false);
	readonly selectionMode = input<"single" | "multiple">("multiple");
	readonly groupValue = input<string | string[] | null>(null);
	readonly onPressedChange = output<boolean>();

	readonly classes = computed(() => {
		const sizes: Record<ToggleSize, string> = { sm: "h-8 px-3 text-[13px]", default: "h-10 px-4 text-sm", lg: "h-12 px-5 text-base" };
		const appearances: Record<ToggleAppearance, string> = {
			outline: this.pressed() ? "bg-emerald-50 text-primary border border-primary" : "bg-surface text-foreground border border-border",
			solid: this.pressed() ? "bg-primary text-primary-foreground" : "bg-neutral-100 text-foreground",
			ghost: this.pressed() ? "bg-neutral-100 text-primary" : "bg-transparent text-muted",
		};
		return `${sizes[this.size()]} ${appearances[this.appearance()]} rounded-md font-semibold transition-all duration-150 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100`;
	});

	handleChange(event: MatButtonToggleChange): void {
		this.onPressedChange.emit(Boolean(event.source.checked));
	}
}
