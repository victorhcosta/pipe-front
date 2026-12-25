import { Component, computed, input, output, signal } from "@angular/core";
import { MatTableModule } from "@angular/material/table";

export interface TableColumn { key: string; label: string; width?: string; align?: "left" | "center" | "right"; sortable?: boolean }

@Component({
	selector: "app-table",
	imports: [MatTableModule],
	host: { class: "block" },
	template: `
		<div [class]="shellClasses()">
			@if (loading()) {
				<div class="space-y-2 p-4" aria-busy="true">
					@for (row of skeletonRows(); track row) {
						<div class="h-10 animate-pulse rounded-md bg-neutral-200 motion-reduce:animate-none"></div>
					}
				</div>
			} @else if (rows().length === 0) {
				<p class="p-6 text-center text-sm text-muted">{{ emptyState() }}</p>
			} @else {
				<table mat-table [dataSource]="rows()" [class]="layout() === 'scroll' ? 'min-w-full' : 'w-full'">
					<caption class="sr-only">{{ caption() }}</caption>
					<ng-container [matColumnDef]="'__select'">
						<th mat-header-cell *matHeaderCellDef class="w-10"></th>
						<td mat-cell *matCellDef="let row">
							<input type="checkbox" [attr.aria-label]="'Select row'" (change)="selectRow(row)" />
						</td>
					</ng-container>
					@for (column of columns(); track column.key) {
						<ng-container [matColumnDef]="column.key">
							<th mat-header-cell *matHeaderCellDef [class]="cellClasses()" [style.text-align]="column.align || 'left'">
								<button type="button" class="inline-flex items-center gap-1 font-semibold" (click)="toggleSort(column.key)">
									{{ column.label }}
									@if (sortable() && column.sortable !== false) {
										<span aria-hidden="true" class="text-xs transition-transform duration-150 motion-reduce:transition-none">{{ sortKey() === column.key ? (sortDirection() === 'asc' ? '▲' : '▼') : '↕' }}</span>
									}
								</button>
							</th>
							<td mat-cell *matCellDef="let row" [class]="cellClasses()" [style.text-align]="column.align || 'left'">{{ cellValue(row, column.key) }}</td>
						</ng-container>
					}
					<tr mat-header-row *matHeaderRowDef="displayedColumns()" class="bg-neutral-100"></tr>
					<tr mat-row *matRowDef="let row; columns: displayedColumns()" class="transition-colors duration-150 hover:bg-neutral-50 motion-reduce:transition-none" [class.bg-emerald-50]="selectedRows().includes(row)" (click)="selectRow(row)"></tr>
				</table>
			}
		</div>
	`,
})
export class TableComponent {
	readonly layout = input<"stacked" | "scroll">("stacked");
	readonly density = input<"comfortable" | "compact">("comfortable");
	readonly selection = input<"none" | "single" | "multi">("none");
	readonly columns = input<TableColumn[]>([]);
	readonly rows = input<Record<string, unknown>[]>([]);
	readonly caption = input<string>("");
	readonly sortable = input<boolean>(true);
	readonly stickyHeader = input<boolean>(false);
	readonly loading = input<boolean>(false);
	readonly emptyState = input<string>("No results");
	readonly onSortChange = output<{ key: string; direction: "asc" | "desc" }>();

	readonly sortKey = signal<string>("");
	readonly sortDirection = signal<"asc" | "desc">("asc");
	readonly selectedRows = signal<Record<string, unknown>[]>([]);
	readonly skeletonRows = computed(() => Array.from({ length: 4 }, (_, i) => i));

	readonly displayedColumns = computed(() => {
		const cols = this.columns().map((column) => column.key);
		return this.selection() === "none" ? cols : ["__select", ...cols];
	});
	readonly shellClasses = computed(() => [
		"w-full overflow-hidden rounded-md border border-border bg-surface",
		this.layout() === "scroll" ? "overflow-x-auto" : "",
		this.stickyHeader() ? "max-h-96 overflow-y-auto" : "",
	].filter(Boolean).join(" "));
	readonly cellClasses = computed(() => this.density() === "compact" ? "px-2.5 py-1.5 text-xs" : "px-4 py-3 text-sm");

	cellValue(row: Record<string, unknown>, key: string): string { return String(row[key] ?? ""); }
	toggleSort(key: string): void {
		if (!this.sortable()) return;
		const direction = this.sortKey() === key && this.sortDirection() === "asc" ? "desc" : "asc";
		this.sortKey.set(key);
		this.sortDirection.set(direction);
		this.onSortChange.emit({ key, direction });
	}
	selectRow(row: Record<string, unknown>): void {
		if (this.selection() === "none") return;
		if (this.selection() === "single") { this.selectedRows.set([row]); return; }
		const exists = this.selectedRows().includes(row);
		this.selectedRows.set(exists ? this.selectedRows().filter((item) => item !== row) : [...this.selectedRows(), row]);
	}
}
