import { Component, computed, input, linkedSignal, output } from "@angular/core";
import { MatExpansionModule } from "@angular/material/expansion";

export interface AccordionItem { id: string; title: string; content: string }
export type AccordionType = "single-open" | "multiple-open";
export type AccordionSize = "default" | "compact";

@Component({
	selector: "app-accordion",
	imports: [MatExpansionModule],
	host: { class: "block" },
	template: `
		<mat-accordion [multi]="type() === 'multiple-open'" [class]="containerClasses()">
			@for (item of items(); track item.id; let index = $index) {
				<mat-expansion-panel
					[expanded]="isOpen(item.id)"
					[disabled]="disabled()"
					(hide)="setOpen(item.id, false)"
					(show)="setOpen(item.id, true)"
					class="border-b border-border last:border-b-0 transition-shadow duration-200 motion-reduce:transition-none"
				>
					<mat-expansion-panel-header [class]="headerClasses()">
						<mat-panel-title class="font-semibold text-foreground">{{ item.title }}</mat-panel-title>
					</mat-expansion-panel-header>
					<div class="pb-2 text-sm leading-6 text-muted transition-opacity duration-200 motion-reduce:transition-none">{{ item.content }}</div>
				</mat-expansion-panel>
			}
		</mat-accordion>
	`,
})
export class AccordionComponent {
	readonly items = input<AccordionItem[]>([]);
	readonly type = input<AccordionType>("single-open");
	readonly size = input<AccordionSize>("default");
	readonly open = input<string[]>([]);
	readonly defaultOpen = input<string[]>([]);
	readonly collapsible = input<boolean>(true);
	readonly disabled = input<boolean>(false);
	readonly headingLevel = input<2 | 3 | 4>(3);
	readonly onChange = output<string[]>();

	readonly openIds = linkedSignal(() => (this.open().length ? this.open() : this.defaultOpen()));
	readonly containerClasses = computed(() => this.size() === "compact" ? "text-[13px]" : "text-sm");
	readonly headerClasses = computed(() => this.size() === "compact" ? "min-h-10" : "min-h-12");

	isOpen(id: string): boolean { return this.openIds().includes(id); }

	setOpen(id: string, next: boolean): void {
		if (this.disabled()) return;
		if (!next) {
			if (!this.collapsible() && this.openIds().length <= 1) return;
			const updated = this.openIds().filter((itemId) => itemId !== id);
			this.openIds.set(updated);
			this.onChange.emit(updated);
			return;
		}
		const updated = this.type() === "multiple-open" ? [...new Set([...this.openIds(), id])] : [id];
		this.openIds.set(updated);
		this.onChange.emit(updated);
	}
}
