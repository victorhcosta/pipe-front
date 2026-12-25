import { Component, computed, input, output } from "@angular/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatSelectChange, MatSelectModule } from "@angular/material/select";

export interface SelectOption { value: string; label: string; disabled?: boolean }
export interface SelectGroup { label: string; options: SelectOption[] }
export type SelectSize = "sm" | "default" | "lg" | "full";
export type SelectAppearance = "full-border" | "underline";

@Component({
	selector: "app-select",
	imports: [MatFormFieldModule, MatSelectModule],
	template: `
		<mat-form-field
			[appearance]="appearance() === 'underline' ? 'fill' : 'outline'"
			[class]="sizeClasses() + ' transition-all duration-150 motion-reduce:transition-none'"
			[class.w-full]="size() === 'full'"
		>
			@if (label()) { <mat-label>{{ label() }}</mat-label> }
			<mat-select
				[value]="resolvedValue()"
				[multiple]="multiple()"
				[disabled]="disabled() || loading()"
				[required]="required()"
				[placeholder]="placeholder()"
				[attr.aria-invalid]="error() ? 'true' : null"
				[attr.aria-busy]="loading() || null"
				(selectionChange)="handleChange($event)"
				(openedChange)="onOpenChange.emit($event)"
			>
				@if (searchable()) {
					<mat-option disabled>{{ searchPlaceholder() }}</mat-option>
				}
				@for (option of options(); track option.value) {
					<mat-option [value]="option.value" [disabled]="option.disabled">{{ option.label }}</mat-option>
				}
				@for (group of groups(); track group.label) {
					<mat-optgroup [label]="group.label">
						@for (option of group.options; track option.value) {
							<mat-option [value]="option.value" [disabled]="option.disabled">{{ option.label }}</mat-option>
						}
					</mat-optgroup>
				}
			</mat-select>
		</mat-form-field>
		@if (error()) {
			<p class="mt-1.5 flex items-center gap-1 text-sm text-danger-text" role="alert">{{ error() }}</p>
		} @else if (description()) {
			<p class="mt-1.5 text-sm text-muted">{{ description() }}</p>
		}
	`,
})
export class SelectComponent {
	readonly size = input<SelectSize>("default");
	readonly appearance = input<SelectAppearance>("full-border");
	readonly multiple = input<boolean>(false);
	readonly searchable = input<boolean>(false);
	readonly options = input<SelectOption[]>([]);
	readonly groups = input<SelectGroup[]>([]);
	readonly value = input<string | string[] | null>(null);
	readonly defaultValue = input<string | string[] | null>(null);
	readonly placeholder = input<string>("Select an option");
	readonly searchPlaceholder = input<string>("Search");
	readonly emptyMessage = input<string>("No options");
	readonly clearable = input<boolean>(false);
	readonly label = input<string>("");
	readonly description = input<string>("");
	readonly error = input<string>("");
	readonly name = input<string>("");
	readonly required = input<boolean>(false);
	readonly disabled = input<boolean>(false);
	readonly loading = input<boolean>(false);
	readonly onChange = output<string | string[] | null>();
	readonly onOpenChange = output<boolean>();

	readonly resolvedValue = computed(() => this.value() ?? this.defaultValue());
	readonly sizeClasses = computed(() => {
		const sizes: Record<SelectSize, string> = { sm: "text-sm", default: "text-base", lg: "text-lg", full: "w-full" };
		return sizes[this.size()];
	});

	handleChange(event: MatSelectChange): void {
		this.onChange.emit(event.value as string | string[] | null);
	}
}
