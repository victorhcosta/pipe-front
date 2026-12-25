import { Component, computed, input, output } from "@angular/core";
import { MatRadioChange, MatRadioModule } from "@angular/material/radio";

export type RadioSize = "sm" | "default" | "lg";
export type RadioVariant = "default" | "described" | "card";
export type RadioOrientation = "vertical" | "horizontal";

@Component({
	selector: "app-radio",
	imports: [MatRadioModule],
	template: `
		<div [class]="containerClasses()">
			<mat-radio-button
				[checked]="checked()"
				[value]="value()"
				[name]="name()"
				[disabled]="disabled()"
				[required]="required()"
				[class]="sizeClasses()"
				[attr.aria-invalid]="error() ? 'true' : null"
				(change)="handleChange($event)"
			>
				<span [class]="variant() === 'card' ? cardLabelClasses : 'font-medium text-foreground'">
					<span class="block">{{ label() }}</span>
					@if (variant() !== "default" && description()) {
						<span class="mt-0.5 block text-sm font-normal text-muted">{{ description() }}</span>
					}
				</span>
			</mat-radio-button>
			@if (error()) {
				<p class="mt-1.5 flex items-center gap-1 text-sm text-danger-text" role="alert">
					<span aria-hidden="true">!</span>
					{{ error() }}
				</p>
			}
		</div>
	`,
})
export class RadioComponent {
	readonly value = input<string>("");
	readonly checked = input<boolean>(false);
	readonly defaultChecked = input<boolean>(false);
	readonly name = input<string>("");
	readonly size = input<RadioSize>("default");
	readonly variant = input<RadioVariant>("default");
	readonly orientation = input<RadioOrientation>("vertical");
	readonly label = input<string>("");
	readonly description = input<string>("");
	readonly error = input<string>("");
	readonly required = input<boolean>(false);
	readonly disabled = input<boolean>(false);
	readonly onValueChange = output<string>();

	readonly containerClasses = computed(() =>
		this.variant() === "card"
			? "rounded-md border border-border bg-surface p-3 transition-colors duration-150 hover:border-primary/50 motion-reduce:transition-none"
			: "",
	);
	readonly sizeClasses = computed(() => ({ sm: "text-[13px]", default: "text-sm", lg: "text-base" })[this.size()]);
	readonly cardLabelClasses = "block w-full";

	handleChange(event: MatRadioChange): void {
		if (event.value) this.onValueChange.emit(event.value);
	}
}
