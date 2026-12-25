import { Component, computed, input, linkedSignal, output } from "@angular/core";

export interface CommandItem { key: string; label: string; icon?: string; shortcut?: string; disabled?: boolean }
export interface CommandGroup { label: string; items: CommandItem[] }

@Component({
	selector: "app-command-palette",
	host: { "(document:keydown.escape)": "handleEscape($event)" },
	template: `
		@if (open()) {
			<div class="fixed inset-0 z-50 flex items-start justify-center bg-neutral-950/70 p-4 pt-[12vh]" role="presentation">
				<div role="dialog" aria-modal="true" [attr.aria-label]="placeholder()" class="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-surface shadow-2xl animate-pop motion-reduce:animate-none">
					<div class="flex items-center gap-2 border-b border-border px-4 py-3">
						<span aria-hidden="true" class="text-muted">⌕</span>
						<input
							type="search"
							class="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
							[placeholder]="placeholder()"
							[value]="queryText()"
							(input)="queryText.set($any($event.target).value)"
						/>
						@if (hotkey()) { <kbd class="rounded border border-border px-1.5 py-0.5 text-[10px] text-muted">{{ hotkey() }}</kbd> }
					</div>
					<div class="max-h-80 overflow-y-auto p-2" role="listbox" aria-label="Command results">
						@if (loading()) {
							@for (row of [1,2,3]; track row) { <div class="m-1 h-9 animate-pulse rounded-md bg-neutral-200 motion-reduce:animate-none"></div> }
						} @else if (filteredGroups().length === 0) {
							<p class="p-6 text-center text-sm text-muted">{{ emptyMessage() }}</p>
						} @else {
							@for (group of filteredGroups(); track group.label) {
								<p class="px-2 py-1.5 text-xs font-semibold uppercase tracking-wide text-muted">{{ group.label }}</p>
								@for (item of group.items; track item.key) {
									<button type="button" role="option" class="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-foreground transition-colors duration-150 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50 motion-reduce:transition-none" [disabled]="item.disabled" (click)="select(item)">
										@if (item.icon) { <span aria-hidden="true">{{ item.icon }}</span> }
										<span class="flex-1">{{ item.label }}</span>
										@if (item.shortcut) { <kbd class="font-mono text-[10px] text-muted">{{ item.shortcut }}</kbd> }
									</button>
								}
							}
						}
					</div>
				</div>
			</div>
		}
	`,
})
export class CommandPaletteComponent {
	readonly open = input<boolean>(false);
	readonly query = input<string>("");
	readonly groups = input<CommandGroup[]>([]);
	readonly placeholder = input<string>("Type a command or search");
	readonly emptyMessage = input<string>("No results");
	readonly loading = input<boolean>(false);
	readonly hotkey = input<string>("⌘K / Ctrl+K");
	readonly closeOnSelect = input<boolean>(true);
	readonly onSelect = output<string>();
	readonly onOpenChange = output<boolean>();

	readonly queryText = linkedSignal(() => this.query());
	readonly filteredGroups = computed(() => {
		const q = this.queryText().toLowerCase().trim();
		return this.groups()
			.map((group) => ({ ...group, items: group.items.filter((item) => !q || item.label.toLowerCase().includes(q)) }))
			.filter((group) => group.items.length > 0);
	});

	select(item: CommandItem): void {
		if (item.disabled) return;
		this.onSelect.emit(item.key);
		if (this.closeOnSelect()) this.onOpenChange.emit(false);
	}
	handleEscape(event: Event): void { if (this.open()) { event.preventDefault(); this.onOpenChange.emit(false); } }
}
