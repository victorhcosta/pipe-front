import { Component, ElementRef, computed, input, signal, viewChild } from "@angular/core";

export type ResizableDirection = "horizontal" | "vertical";

@Component({
	selector: "app-resizable-container",
	host: { class: "block" },
	template: `
		<div #container [class]="containerClasses()" [style.height.px]="direction() === 'vertical' ? 420 : null">
			<div [class]="panelClasses()" [style.flex-basis.%]="sizePercent()">
				<ng-content select="[panelStart]" />
			</div>
			<div
				role="separator"
				[attr.aria-orientation]="direction() === 'horizontal' ? 'vertical' : 'horizontal'"
				[attr.aria-valuenow]="valueNow()"
				[attr.aria-valuemin]="0"
				[attr.aria-valuemax]="100"
				[attr.aria-disabled]="disabled() ? 'true' : null"
				[attr.tabindex]="disabled() ? -1 : 0"
				[class]="dividerClasses()"
				(keydown)="handleKeydown($event)"
				(pointerdown)="startDrag($event)"
				(pointermove)="drag($event)"
				(pointerup)="stopDrag()"
			>
				<span aria-hidden="true" class="rounded-full bg-neutral-400 transition-colors duration-150 motion-reduce:transition-none" [class]="gripClasses()"></span>
			</div>
			<div class="min-w-0 flex-1 overflow-auto p-3"><ng-content select="[panelEnd]" /></div>
		</div>
	`,
})
export class ResizableContainerComponent {
	readonly direction = input<ResizableDirection>("horizontal");
	readonly size = input<"default" | "sm">("default");
	readonly defaultSize = input<number | string>(50);
	readonly minSize = input<number>(200);
	readonly maxSize = input<number>(480);
	readonly collapsible = input<boolean>(true);
	readonly disabled = input<boolean>(false);

	readonly container = viewChild<ElementRef<HTMLElement>>("container");
	readonly sizePercent = signal(50);
	readonly valueNow = computed(() => Math.round(this.sizePercent()));
	readonly dragging = signal(false);

	readonly containerClasses = computed(() => `flex overflow-hidden rounded-lg border border-border bg-surface ${this.direction() === "vertical" ? "flex-col" : "flex-row"}`);
	readonly panelClasses = computed(() => this.direction() === "vertical" ? "min-h-0 overflow-auto p-3 transition-[flex-basis] duration-150 motion-reduce:transition-none" : "min-w-0 overflow-auto p-3 transition-[flex-basis] duration-150 motion-reduce:transition-none");
	readonly dividerClasses = computed(() => {
		const thickness = this.size() === "sm" ? "h-1 w-full" : "h-2 w-full";
		const vertical = this.size() === "sm" ? "w-1 h-full" : "w-2 h-full";
		return `flex shrink-0 items-center justify-center bg-neutral-100 transition-colors duration-150 hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none ${this.direction() === "vertical" ? thickness : vertical} ${this.disabled() ? "cursor-not-allowed opacity-50" : this.direction() === "vertical" ? "cursor-row-resize" : "cursor-col-resize"}`;
	});
	readonly gripClasses = computed(() => this.direction() === "vertical" ? "h-1 w-8" : "h-8 w-1");

	startDrag(event: PointerEvent): void {
		if (this.disabled()) return;
		this.dragging.set(true);
		(event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
	}
	drag(event: PointerEvent): void {
		if (!this.dragging() || this.disabled()) return;
		const rect = this.container()?.nativeElement.getBoundingClientRect();
		if (!rect) return;
		const percent = this.direction() === "horizontal"
			? ((event.clientX - rect.left) / rect.width) * 100
			: ((event.clientY - rect.top) / rect.height) * 100;
		const minPercent = this.direction() === "horizontal" ? (this.minSize() / rect.width) * 100 : (this.minSize() / rect.height) * 100;
		const maxPercent = this.direction() === "horizontal" ? (this.maxSize() / rect.width) * 100 : (this.maxSize() / rect.height) * 100;
		this.sizePercent.set(Math.min(100 - minPercent, Math.max(this.collapsible() ? 0 : minPercent, Math.min(percent, maxPercent))));
	}
	stopDrag(): void { this.dragging.set(false); }
	handleKeydown(event: KeyboardEvent): void {
		if (this.disabled()) return;
		const delta = event.key === "ArrowRight" || event.key === "ArrowDown" ? 5 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -5 : 0;
		if (delta) { event.preventDefault(); this.sizePercent.set(Math.min(90, Math.max(10, this.sizePercent() + delta))); }
	}
}
