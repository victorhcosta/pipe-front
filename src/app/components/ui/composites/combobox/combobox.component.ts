import { Component, computed, input, output, signal } from "@angular/core";
import { MatAutocompleteModule, MatAutocompleteSelectedEvent } from "@angular/material/autocomplete";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";

export interface ComboboxOption { key: string; label: string; section?: string; disabled?: boolean }

@Component({
	selector: "app-combobox",
	imports: [MatAutocompleteModule, MatFormFieldModule, MatInputModule],
	template: `
		<mat-form-field [class]="(size() === 'sm' ? 'text-sm w-full' : 'text-base w-full') + ' transition-all duration-150 ease-out motion-reduce:transition-none'">
			<mat-label>{{ placeholder() }}</mat-label>
			<input
				matInput
				[matAutocomplete]="auto"
				[value]="query()"
				[disabled]="disabled()"
				[attr.aria-label]="placeholder()"
				(input)="handleInput($event)"
			/>
			@if (clearable() && query()) {
				<button matSuffix type="button" aria-label="Clear" (click)="clear()">×</button>
			}
			<mat-autocomplete #auto="matAutocomplete" (opened)="onOpenChange.emit(true)" (closed)="onOpenChange.emit(false)" (optionSelected)="handleSelected($event)">
				@if (loading()) {
					<mat-option disabled>Loading...</mat-option>
				} @else {
					@for (option of filteredOptions(); track option.key) {
						<mat-option [value]="option.label" [disabled]="option.disabled">{{ option.label }}</mat-option>
					} @empty {
						<mat-option disabled>{{ emptyText() }}</mat-option>
					}
				}
			</mat-autocomplete>
		</mat-form-field>
	`,
})
export class ComboboxComponent {
	readonly value = input<string | null>(null);
	readonly options = input<ComboboxOption[]>([]);
	readonly placeholder = input<string>("Search or select");
	readonly size = input<"md" | "sm">("md");
	readonly clearable = input<boolean>(true);
	readonly loading = input<boolean>(false);
	readonly emptyText = input<string>("No matches");
	readonly disabled = input<boolean>(false);
	readonly onChange = output<string>();
	readonly onOpenChange = output<boolean>();

	readonly query = signal("");
	readonly filteredOptions = computed(() => {
		const query = this.query().toLowerCase().trim();
		if (!query) return this.options();
		return this.options().filter((option) => option.label.toLowerCase().includes(query));
	});

	handleInput(event: Event): void { this.query.set((event.target as HTMLInputElement).value); }

	handleSelected(event: MatAutocompleteSelectedEvent): void {
		const selected = event.option.value as string;
		this.query.set(selected);
		const match = this.options().find((option) => option.label === selected);
		if (match) this.onChange.emit(match.key);
	}

	clear(): void { this.query.set(""); this.onChange.emit(""); }
}
