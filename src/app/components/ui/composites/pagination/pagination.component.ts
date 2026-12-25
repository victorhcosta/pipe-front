import { Component, computed, input, output, signal } from "@angular/core";
import { MatPaginatorModule, type PageEvent } from "@angular/material/paginator";

export type PaginationType = "numbered" | "compact" | "with-page-size";
export type PaginationSize = "default" | "sm";

@Component({
	selector: "app-pagination",
	imports: [MatPaginatorModule],
	host: { class: "block" },
	template: `
		<nav [attr.aria-label]="ariaLabel()" class="flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-surface px-4 py-3 transition-colors duration-150 hover:border-neutral-300 motion-reduce:transition-none">
			@if (showSummary()) {
				<span class="text-sm text-muted">{{ summary() }}</span>
			}
			<mat-paginator
				[length]="totalItems()"
				[pageSize]="pageSize()"
				[pageIndex]="activePage() - 1"
				[pageSizeOptions]="type() === 'with-page-size' ? pageSizeOptions() : []"
				[showFirstLastButtons]="type() !== 'compact'"
				[disabled]="disabled()"
				[class]="size() === 'sm' ? 'text-[13px]' : 'text-sm'"
				(page)="handlePage($event)"
			/>
		</nav>
	`,
})
export class PaginationComponent {
	readonly type = input<PaginationType>("numbered");
	readonly currentPage = input<number>(1);
	readonly totalItems = input<number>(0);
	readonly pageSize = input<number>(10);
	readonly pageSizeOptions = input<number[]>([10, 25, 50]);
	readonly siblingCount = input<number>(1);
	readonly showSummary = input<boolean>(true);
	readonly size = input<PaginationSize>("default");
	readonly disabled = input<boolean>(false);
	readonly ariaLabel = input<string>("Pagination");
	readonly onPageChange = output<PageEvent>();

	readonly internalPage = signal(1);
	readonly activePage = computed(() => this.currentPage() || this.internalPage());
	readonly summary = computed(() => {
		if (!this.totalItems()) return "0 results";
		const start = (this.activePage() - 1) * this.pageSize() + 1;
		const end = Math.min(this.activePage() * this.pageSize(), this.totalItems());
		return `${start}–${end} of ${this.totalItems()} results`;
	});

	handlePage(event: PageEvent): void {
		this.internalPage.set(event.pageIndex + 1);
		this.onPageChange.emit(event);
	}
}
