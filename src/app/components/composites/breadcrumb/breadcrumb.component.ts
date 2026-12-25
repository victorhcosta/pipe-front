import { Component, computed, input, output, signal } from "@angular/core";

export interface BreadcrumbItem { label: string; href?: string; current?: boolean; disabled?: boolean }
export type BreadcrumbLayout = "trail" | "back";
export type BreadcrumbSeparator = "chevron" | "slash" | "arrow";
export type BreadcrumbCollapse = "never" | "auto" | "always";

@Component({
	selector: "app-breadcrumb",
	host: { class: "block" },
	template: `
		<nav [attr.aria-label]="ariaLabel()" class="text-sm">
			@if (layout() === "back") {
				<a [href]="previousHref() || '#'" class="inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-semibold text-muted transition-colors duration-150 hover:bg-emerald-50 hover:text-primary motion-reduce:transition-none" (click)="handleNavigate(previousItem(), $event)">
					<span aria-hidden="true">←</span>
					<span>{{ previousLabel() }}</span>
				</a>
				<span class="mx-2 text-muted" aria-hidden="true">{{ separatorGlyph() }}</span>
				<span class="font-bold text-foreground" aria-current="page">{{ currentLabel() }}</span>
			} @else {
				<ol class="flex flex-wrap items-center gap-1">
					@for (item of visibleItems(); track item.label; let index = $index) {
						<li class="flex items-center gap-1">
							@if (index > 0) { <span class="text-muted" aria-hidden="true">{{ separatorGlyph() }}</span> }
							@if (shouldCollapse() && index === 1) {
								<button type="button" class="rounded-md px-2 py-1 text-muted transition-colors duration-150 hover:bg-neutral-100 motion-reduce:transition-none" [attr.aria-label]="'Show hidden breadcrumb items'" (click)="expanded.set(true)">…</button>
								<span class="text-muted" aria-hidden="true">{{ separatorGlyph() }}</span>
							}
							@if (isCurrent(item, index)) {
								<span class="rounded-md px-2 py-1 font-bold text-foreground" aria-current="page" [style.max-width.px]="truncate()" [title]="item.label">{{ item.label }}</span>
							} @else if (item.disabled) {
								<span class="px-2 py-1 text-muted/60">{{ item.label }}</span>
							} @else {
								<a [href]="item.href || '#'" [class]="linkClasses()" [style.max-width.px]="truncate()" [title]="item.label" (click)="handleNavigate(item, $event)">{{ item.label }}</a>
							}
						</li>
					}
				</ol>
			}
		</nav>
	`,
})
export class BreadcrumbComponent {
	readonly items = input<BreadcrumbItem[]>([]);
	readonly layout = input<BreadcrumbLayout>("trail");
	readonly separator = input<BreadcrumbSeparator>("chevron");
	readonly collapse = input<BreadcrumbCollapse>("auto");
	readonly maxItems = input<number>(4);
	readonly current = input<boolean>(false);
	readonly disabled = input<boolean>(false);
	readonly truncate = input<number>(240);
	readonly size = input<"sm" | "md">("md");
	readonly ariaLabel = input<string>("Breadcrumb");
	readonly onNavigate = output<BreadcrumbItem>();

	readonly expanded = signal(false);
	readonly separatorGlyph = computed(() => ({ chevron: "›", slash: "/", arrow: "→" })[this.separator()]);
	readonly shouldCollapse = computed(() => !this.expanded() && this.collapse() !== "never" && this.items().length > this.maxItems());
	readonly visibleItems = computed(() => {
		const items = this.items();
		if (!this.shouldCollapse()) return items;
		return [items[0], items[items.length - 1]];
	});
	readonly previousItem = computed(() => this.items()[Math.max(0, this.items().length - 2)] ?? { label: "Back" });
	readonly previousLabel = computed(() => this.previousItem().label);
	readonly previousHref = computed(() => this.previousItem().href ?? "");
	readonly currentLabel = computed(() => this.items()[this.items().length - 1]?.label ?? "");
	readonly linkClasses = computed(() => `truncate rounded-md px-2 py-1 transition-colors duration-150 hover:bg-emerald-50 hover:text-primary motion-reduce:transition-none ${this.size() === "sm" ? "text-xs" : "text-sm"} text-muted`);

	isCurrent(item: BreadcrumbItem, index: number): boolean {
		return item.current ?? (index === this.visibleItems().length - 1);
	}
	handleNavigate(item: BreadcrumbItem | undefined, event: MouseEvent): void {
		if (!item || item.disabled) { event.preventDefault(); return; }
		this.onNavigate.emit(item);
	}
}
