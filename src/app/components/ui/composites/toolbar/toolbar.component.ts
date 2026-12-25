import { Component, input, output } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatToolbarModule } from "@angular/material/toolbar";

export interface ToolbarFilter { label: string; value: string }

@Component({
	selector: "app-toolbar",
	imports: [MatToolbarModule, MatButtonModule, MatFormFieldModule, MatInputModule],
	host: { class: "block" },
	template: `
		<mat-toolbar [class]="containerClasses()">
			<div class="flex w-full flex-wrap items-center gap-3">
				<h2 class="font-display text-lg font-semibold text-foreground">{{ title() }}</h2>
				@if (search()) {
					<mat-form-field class="min-w-48 flex-1 text-sm" subscriptSizing="dynamic">
						<mat-label>{{ searchPlaceholder() }}</mat-label>
						<input matInput [placeholder]="searchPlaceholder()" (input)="onSearchChange.emit($any($event.target).value)" />
					</mat-form-field>
				}
				@if (filters().length > 0) {
					<div class="flex flex-wrap items-center gap-2">
						@for (filter of filters(); track filter.value) {
							<button mat-stroked-button type="button" class="rounded-md text-xs transition-transform duration-150 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100" (click)="onFilterChange.emit(filter.value)">{{ filter.label }}</button>
						}
					</div>
				}
				@if (count() !== undefined) { <span class="text-sm text-muted">{{ count() }}</span> }
				<div class="ml-auto flex items-center gap-2"><ng-content select="[actions]" /></div>
			</div>
		</mat-toolbar>
	`,
})
export class ToolbarComponent {
	readonly title = input<string>("");
	readonly search = input<boolean>(true);
	readonly searchPlaceholder = input<string>("Search...");
	readonly filters = input<ToolbarFilter[]>([]);
	readonly count = input<number | string | undefined>(undefined);
	readonly sticky = input<boolean>(false);
	readonly density = input<"md" | "sm">("md");
	readonly onSearchChange = output<string>();
	readonly onFilterChange = output<string>();

	readonly containerClasses = () => [
		"rounded-md border border-border bg-surface transition-shadow duration-150 motion-reduce:transition-none",
		this.sticky() ? "sticky top-0 z-20 shadow-sm" : "",
		this.density() === "sm" ? "min-h-12 text-sm" : "min-h-16",
	].filter(Boolean).join(" ");
}
