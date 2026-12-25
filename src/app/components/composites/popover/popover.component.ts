import { Component, ElementRef, computed, inject, input, linkedSignal, output, signal } from "@angular/core";

export type PopoverType = "content" | "menu" | "form";
export type PopoverSize = "sm" | "default" | "lg";
export type PopoverPlacement = "top" | "bottom" | "left" | "right";
export type PopoverAlign = "start" | "center" | "end";

@Component({
	selector: "app-popover",
	host: {
		class: "relative inline-block",
		"(document:click)": "handleDocumentClick($event)",
		"(document:keydown.escape)": "handleEscape($event)",
	},
	template: `
		<button
			type="button"
			[attr.aria-expanded]="visible()"
			[attr.aria-haspopup]="type() === 'menu' ? 'menu' : 'dialog'"
			class="rounded-md border border-border bg-surface px-3 py-2 text-sm font-semibold text-foreground transition-all duration-150 hover:bg-neutral-100 active:scale-[0.98] motion-reduce:transition-none"
			(click)="toggle()"
		>
			{{ triggerLabel() }}
		</button>
		@if (visible()) {
			<div [class]="panelClasses()" [attr.role]="type() === 'menu' ? 'menu' : 'dialog'" [attr.aria-label]="title() || null" [style.margin-top.px]="placement() === 'bottom' ? offset() : 0">
				@if (title()) {
					<header class="mb-2 flex items-center justify-between gap-2">
						<h3 class="text-sm font-semibold text-foreground">{{ title() }}</h3>
						<button type="button" class="rounded p-1 text-muted transition-colors duration-150 hover:bg-neutral-100 motion-reduce:transition-none" aria-label="Close" (click)="close()">×</button>
					</header>
				}
				<div class="text-sm text-foreground"><ng-content /></div>
			</div>
		}
	`,
})
export class PopoverComponent {
	private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
	readonly type = input<PopoverType>("content");
	readonly size = input<PopoverSize>("default");
	readonly placement = input<PopoverPlacement>("bottom");
	readonly align = input<PopoverAlign>("start");
	readonly offset = input<number>(8);
	readonly open = input<boolean>(false);
	readonly showArrow = input<boolean>(false);
	readonly title = input<string>("");
	readonly closeOnEscape = input<boolean>(true);
	readonly closeOnOutside = input<boolean>(true);
	readonly triggerLabel = input<string>("Open");
	readonly onOpenChange = output<boolean>();

	readonly visible = linkedSignal(() => this.open());
	readonly panelClasses = computed(() => {
		const widths: Record<PopoverSize, string> = { sm: "w-60", default: "w-72", lg: "w-85" };
		const align: Record<PopoverAlign, string> = { start: "left-0", center: "left-1/2 -translate-x-1/2", end: "right-0" };
		const position: Record<PopoverPlacement, string> = {
			top: "bottom-full mb-2",
			bottom: "top-full mt-2",
			left: "right-full top-0 mr-2",
			right: "left-full top-0 ml-2",
		};
		return `absolute z-40 ${widths[this.size()]} max-w-[calc(100vw-2rem)] ${position[this.placement()]} ${align[this.align()]} rounded-lg border border-border bg-surface p-3 shadow-lg transition-all duration-150 animate-pop motion-reduce:animate-none motion-reduce:transition-none`;
	});

	toggle(): void { this.setOpen(!this.visible()); }
	close(): void { this.setOpen(false); }
	setOpen(next: boolean): void { this.visible.set(next); this.onOpenChange.emit(next); }
	handleDocumentClick(event: MouseEvent): void {
		if (!this.visible() || !this.closeOnOutside()) return;
		const target = event.target as Node | null;
		if (target && !this.host.nativeElement.contains(target)) this.close();
	}
	handleEscape(event: Event): void { if (this.visible() && this.closeOnEscape()) { event.preventDefault(); this.close(); } }
}
