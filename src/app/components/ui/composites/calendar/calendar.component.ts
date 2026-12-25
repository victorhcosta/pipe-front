import { Component, computed, input, output, signal } from "@angular/core";
import { provideNativeDateAdapter } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";

export type CalendarSelectionMode = "single" | "range";
export type CalendarSize = "default" | "compact";

@Component({
	selector: "app-calendar",
	imports: [MatDatepickerModule],
	providers: [provideNativeDateAdapter()],
	host: { class: "inline-block" },
	template: `
		<div [class]="containerClasses()">
			<mat-calendar
				[selected]="selectedDate()"
				[startAt]="resolvedMonth()"
				[minDate]="minDate()"
				[maxDate]="maxDate()"
				(selectedChange)="handleSelected($event)"
			/>
		</div>
	`,
})
export class CalendarComponent {
	readonly selectionMode = input<CalendarSelectionMode>("single");
	readonly value = input<Date | null>(null);
	readonly defaultValue = input<Date | null>(null);
	readonly month = input<Date | null>(null);
	readonly weekStartsOn = input<number>(0);
	readonly minDate = input<Date | null>(null);
	readonly maxDate = input<Date | null>(null);
	readonly showOutsideDays = input<boolean>(true);
	readonly size = input<CalendarSize>("default");
	readonly onChange = output<Date>();

	readonly internalValue = signal<Date | null>(null);
	readonly selectedDate = computed(() => this.value() ?? this.defaultValue() ?? this.internalValue());
	readonly resolvedMonth = computed(() => this.month() ?? this.value() ?? this.defaultValue() ?? new Date());
	readonly containerClasses = computed(() =>
		this.size() === "compact"
			? "rounded-md border border-border bg-surface p-2 text-xs transition-shadow duration-200 hover:shadow-md motion-reduce:transition-none"
			: "rounded-md border border-border bg-surface p-3 transition-shadow duration-200 hover:shadow-md motion-reduce:transition-none",
	);

	handleSelected(date: Date | null): void {
		if (!date) return;
		this.internalValue.set(date);
		this.onChange.emit(date);
	}
}
