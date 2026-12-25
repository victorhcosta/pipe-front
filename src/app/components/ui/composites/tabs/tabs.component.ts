import { Component, input, linkedSignal, output } from "@angular/core";
import { MatTabsModule } from "@angular/material/tabs";

export interface TabConfig { id: string; label: string; badge?: string | number; disabled?: boolean; panel: string }
export type TabsType = "underline" | "enclosed" | "pills";

@Component({
	selector: "app-tabs",
	imports: [MatTabsModule],
	host: { class: "block" },
	template: `
		<mat-tab-group
			[selectedIndex]="activeIndex()"
			[animationDuration]="'200ms'"
			[mat-stretch-tabs]="false"
			[class]="typeClass() + ' animate-enter motion-reduce:animate-none'"
			(selectedIndexChange)="handleSelect($event)"
		>
			@for (tab of tabs(); track tab.id) {
				<mat-tab [label]="tabLabel(tab)" [disabled]="!!tab.disabled">
					<ng-template matTabContent>
						<div class="p-4 text-sm text-foreground">{{ tab.panel }}</div>
					</ng-template>
				</mat-tab>
			}
		</mat-tab-group>
	`,
})
export class TabsComponent {
	readonly type = input<TabsType>("underline");
	readonly size = input<"sm" | "md">("md");
	readonly orientation = input<"horizontal" | "vertical">("horizontal");
	readonly activation = input<"auto" | "manual">("auto");
	readonly tabs = input<TabConfig[]>([]);
	readonly defaultIndex = input<number>(0);
	readonly className = input<string>("");
	readonly onChange = output<string>();

	readonly activeIndex = linkedSignal(() => this.defaultIndex());
	readonly typeClass = () => this.className();

	tabLabel(tab: TabConfig): string { return tab.badge !== undefined ? `${tab.label} (${tab.badge})` : tab.label; }
	handleSelect(index: number): void {
		this.activeIndex.set(index);
		const tab = this.tabs()[index];
		if (tab) this.onChange.emit(tab.id);
	}
}
