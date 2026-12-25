import { Component, computed, input, output } from "@angular/core";

export interface BottomBarItem { label: string; icon: string; href?: string; badge?: boolean; badgeCount?: number }
export type BottomBarType = "tabs" | "center-action" | "badges";
export type BottomBarSize = "default" | "sm";

@Component({
	selector: "app-bottom-bar",
	host: { class: "block" },
	template: `
		<nav
			[attr.aria-label]="ariaLabel()"
			[class]="containerClasses()"
			[attr.aria-hidden]="hidden() ? 'true' : null"
		>
			@for (item of items(); track item.label; let index = $index) {
				@if (type() === "center-action" && index === centerIndex()) {
					<button type="button" class="inline-flex size-12 -translate-y-4 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground shadow-lg transition-all duration-150 hover:scale-105 active:scale-95 motion-reduce:transition-none motion-reduce:hover:scale-100" [attr.aria-label]="item.label" disabled>
						<span aria-hidden="true">+</span>
					</button>
				} @else {
					@if (item.href) {
						<a [href]="item.href" [class]="itemClasses(index)" [attr.aria-current]="index === activeIndex() ? 'page' : null" (click)="onItemPress.emit({ index: index, item: item })">
							<span class="text-base" aria-hidden="true">{{ item.icon }}</span>
							<span>{{ item.label }}</span>
							@if (badgeText(item); as badge) { <span class="absolute right-2 top-1 rounded-full bg-danger px-1.5 text-[10px] font-semibold text-white">{{ badge }}</span> }
						</a>
					} @else {
						<button type="button" [class]="itemClasses(index)" [attr.aria-current]="index === activeIndex() ? 'page' : null" [attr.aria-label]="badgeText(item) ? item.label + ', ' + badgeText(item) + ' new' : item.label" (click)="onItemPress.emit({ index: index, item: item })">
							<span class="text-base" aria-hidden="true">{{ item.icon }}</span>
							<span>{{ item.label }}</span>
							@if (badgeText(item); as badge) { <span class="absolute right-2 top-1 rounded-full bg-danger px-1.5 text-[10px] font-semibold text-white">{{ badge }}</span> }
						</button>
					}
				}
			}
		</nav>
	`,
})
export class BottomBarComponent {
	readonly type = input<BottomBarType>("tabs");
	readonly size = input<BottomBarSize>("default");
	readonly items = input<BottomBarItem[]>([]);
	readonly activeIndex = input<number>(0);
	readonly safeAreaInset = input<boolean | number>(true);
	readonly ariaLabel = input<string>("Primary");
	readonly hidden = input<boolean>(false);
	readonly onItemPress = output<{ index: number; item: BottomBarItem }>();

	readonly centerIndex = computed(() => Math.floor(this.items().length / 2));
	readonly containerClasses = computed(() => {
		const height = this.size() === "sm" ? "h-14 text-[9px]" : "h-[72px] text-[10px]";
		return `fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-border bg-surface px-2 transition-transform duration-200 ${height} ${this.hidden() ? "translate-y-full" : "translate-y-0"} motion-reduce:transition-none`;
	});
	itemClasses(index: number): string {
		const active = index === this.activeIndex();
		return `relative inline-flex min-h-11 min-w-11 flex-1 flex-col items-center justify-center gap-0.5 rounded-md transition-colors duration-150 motion-reduce:transition-none ${active ? "text-primary" : "text-muted hover:text-foreground"}`;
	}
	badgeText(item: BottomBarItem): string {
		if (item.badgeCount !== undefined) return item.badgeCount > 99 ? "99+" : String(item.badgeCount);
		return item.badge ? "" : "";
	}
}
