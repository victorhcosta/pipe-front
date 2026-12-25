import { Component, computed, input, output } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatMenuModule } from "@angular/material/menu";

export interface DropdownMenuItem { label: string; icon?: string; shortcut?: string; disabled?: boolean; destructive?: boolean; checkbox?: boolean; radio?: boolean; checked?: boolean }

@Component({
	selector: "app-dropdown-menu",
	imports: [MatButtonModule, MatMenuModule],
	host: { class: "inline-block" },
	template: `
		<button
			mat-button
			type="button"
			[matMenuTriggerFor]="menu"
			[disabled]="disabled()"
			[attr.aria-label]="label() || null"
			[attr.aria-haspopup]="'menu'"
			(menuOpened)="onOpenChange.emit(true)"
			(menuClosed)="onOpenChange.emit(false)"
			class="rounded-md font-semibold transition-all duration-150 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
		>
			{{ triggerLabel() }}
		</button>
		<mat-menu #menu="matMenu" [xPosition]="placement().endsWith('end') ? 'after' : 'before'" [yPosition]="placement().startsWith('top') ? 'above' : 'below'">
			@for (item of items(); track item.label) {
				<button
					mat-menu-item
					type="button"
					[disabled]="item.disabled"
					[class.text-danger]="item.destructive"
					(click)="select(item)"
				>
					@if (item.checkbox || item.radio) { <span class="mr-2" aria-hidden="true">{{ item.checked ? '●' : '○' }}</span> }
					<span>{{ item.label }}</span>
					@if (item.shortcut) { <span class="ml-auto pl-4 font-mono text-xs text-muted" aria-hidden="true">{{ item.shortcut }}</span> }
				</button>
			}
		</mat-menu>
	`,
})
export class DropdownMenuComponent {
	readonly triggerLabel = input<string>("Actions");
	readonly trigger = input<"button" | "ghost" | "icon">("button");
	readonly items = input<DropdownMenuItem[]>([]);
	readonly placement = input<"bottom-start" | "bottom-end" | "top-start" | "top-end">("bottom-start");
	readonly open = input<boolean>(false);
	readonly closeOnSelect = input<boolean>(true);
	readonly label = input<string>("");
	readonly disabled = input<boolean>(false);
	readonly onSelect = output<string>();
	readonly onOpenChange = output<boolean>();

	readonly variantClass = computed(() => this.trigger() === "ghost" ? "text-muted" : "");
	select(item: DropdownMenuItem): void { if (!item.disabled) this.onSelect.emit(item.label); }
}
