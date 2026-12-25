import { Component, computed, input, output } from "@angular/core";
import { MatSlideToggleChange, MatSlideToggleModule } from "@angular/material/slide-toggle";

export type SwitchSize = "sm" | "default" | "lg";
export type SwitchVariant = "default" | "described" | "card";

@Component({
	selector: "app-switch",
	imports: [MatSlideToggleModule],
	template: `
		<div [class]="wrapperClasses()">
			<mat-slide-toggle
				[checked]="checked()"
				[disabled]="disabled()"
				[required]="required()"
				[name]="name()"
				[class]="sizeClasses()"
				[attr.aria-invalid]="error() ? 'true' : null"
				(change)="handleChange($event)"
			>
				<span class="block text-sm font-medium text-foreground">{{ label() }}</span>
				@if (variant() !== "default" && description()) {
					<span class="mt-0.5 block text-sm font-normal text-muted">{{ description() }}</span>
				}
			</mat-slide-toggle>
			@if (error()) { <p class="mt-1.5 text-sm text-danger-text" role="alert">{{ error() }}</p> }
		</div>
	`,
})
export class SwitchComponent {
	readonly checked = input<boolean>(false);
	readonly defaultChecked = input<boolean>(false);
	readonly size = input<SwitchSize>("default");
	readonly variant = input<SwitchVariant>("default");
	readonly label = input<string>("");
	readonly description = input<string>("");
	readonly error = input<string>("");
	readonly name = input<string>("");
	readonly value = input<string>("on");
	readonly required = input<boolean>(false);
	readonly disabled = input<boolean>(false);
	readonly onCheckedChange = output<boolean>();

	readonly wrapperClasses = computed(() =>
		this.variant() === "card"
			? "rounded-md border border-border bg-surface p-3 transition-colors duration-150 hover:border-primary/50 motion-reduce:transition-none"
			: "",
	);
	readonly sizeClasses = computed(() => ({ sm: "text-[13px]", default: "text-sm", lg: "text-base" })[this.size()]);

	handleChange(event: MatSlideToggleChange): void {
		this.onCheckedChange.emit(event.checked);
	}
}
