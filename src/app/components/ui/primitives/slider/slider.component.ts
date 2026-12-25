import { Component, computed, input, output } from "@angular/core";
import { MatSliderModule } from "@angular/material/slider";

export type SliderType = "single" | "range";
export type SliderSize = "sm" | "default" | "lg";

@Component({
	selector: "app-slider",
	imports: [MatSliderModule],
	host: { class: "block" },
	template: `
		<div class="w-full">
			@if (label() || showValue()) {
				<div class="mb-1 flex items-center justify-between text-sm">
					@if (label()) { <span class="font-semibold text-foreground">{{ label() }}</span> }
					@if (showValue()) { <span class="font-mono text-xs text-muted">{{ displayValue() }}</span> }
				</div>
			}
			<mat-slider
				[class]="sizeClasses()"
				[min]="min()"
				[max]="max()"
				[step]="step()"
				[disabled]="disabled()"
				[discrete]="true"
				[showTickMarks]="showScale()"
				[attr.aria-invalid]="error() ? 'true' : null"
				[attr.aria-label]="label() || 'Slider'"
			>
				@if (type() === "range") {
					<input matSliderStartThumb [value]="rangeValues()[0]" (valueChange)="handleValueChange(0, $event)" [attr.aria-label]="label() ? label() + ' minimum' : 'Minimum'" />
					<input matSliderEndThumb [value]="rangeValues()[1]" (valueChange)="handleValueChange(1, $event)" [attr.aria-label]="label() ? label() + ' maximum' : 'Maximum'" />
				} @else {
					<input matSliderThumb [value]="singleValue()" (valueChange)="handleValueChange(0, $event)" [attr.aria-label]="label() || 'Value'" />
				}
			</mat-slider>
			@if (showScale()) {
				<div class="mt-0.5 flex justify-between text-xs text-muted"><span>{{ min() }}</span><span>{{ max() }}</span></div>
			}
			@if (error()) { <p class="mt-1 text-sm text-danger-text" role="alert">{{ error() }}</p> }
		</div>
	`,
})
export class SliderComponent {
	readonly type = input<SliderType>("single");
	readonly size = input<SliderSize>("default");
	readonly min = input<number>(0);
	readonly max = input<number>(100);
	readonly step = input<number>(1);
	readonly value = input<number | number[] | null>(null);
	readonly defaultValue = input<number | number[] | null>(null);
	readonly label = input<string>("");
	readonly showValue = input<boolean>(true);
	readonly showScale = input<boolean>(false);
	readonly formatValue = input<((value: number) => string) | null>(null);
	readonly disabled = input<boolean>(false);
	readonly required = input<boolean>(false);
	readonly name = input<string>("");
	readonly error = input<string>("");
	readonly onValueChange = output<number | number[]>();
	readonly onChange = output<number | number[]>();

	readonly singleValue = computed(() => {
		const current = this.value() ?? this.defaultValue();
		return typeof current === "number" ? current : this.min();
	});
	readonly rangeValues = computed<[number, number]>(() => {
		const current = this.value() ?? this.defaultValue();
		if (Array.isArray(current) && current.length >= 2) return [current[0], current[1]];
		return [this.min(), this.max()];
	});
	readonly displayValue = computed(() => {
		const formatter = this.formatValue();
		const value = this.type() === "range" ? this.rangeValues() : this.singleValue();
		if (Array.isArray(value)) return `${value[0]} – ${value[1]}`;
		return formatter ? formatter(value) : String(value);
	});
	readonly sizeClasses = computed(() => ({ sm: "w-full", default: "w-full", lg: "w-full" })[this.size()] + " transition-all duration-150 motion-reduce:transition-none");

	handleValueChange(index: number, next: number): void {
		if (this.disabled()) return;
		if (this.type() === "range") {
			const values = [...this.rangeValues()] as [number, number];
			values[index] = next;
			this.onValueChange.emit(values);
			this.onChange.emit(values);
			return;
		}
		this.onValueChange.emit(next);
		this.onChange.emit(next);
	}
}
