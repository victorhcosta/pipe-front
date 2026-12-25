import { Component, computed, input, output } from "@angular/core";
import { MatDialogModule } from "@angular/material/dialog";

export type SheetSide = "right" | "left" | "bottom";
export type SheetSize = "sm" | "md" | "lg";

@Component({
	selector: "app-sheet",
	imports: [MatDialogModule],
	host: { "(document:keydown.escape)": "handleEscape($event)" },
	template: `
		@if (open()) {
			<div class="fixed inset-0 z-50">
				@if (backdrop()) {
					<div class="absolute inset-0 bg-neutral-950/35 transition-opacity duration-200 motion-reduce:transition-none" aria-hidden="true" (click)="handleBackdrop()"></div>
				}
				<aside [attr.role]="'dialog'" aria-modal="true" [attr.aria-labelledby]="title() ? titleId : null" [class]="panelClasses()">
					<header mat-dialog-title class="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
						<h2 class="text-base font-bold text-foreground">{{ title() }}</h2>
						<button type="button" class="inline-flex size-10 items-center justify-center rounded-md transition-colors duration-150 hover:bg-neutral-100 motion-reduce:transition-none" aria-label="Fechar" (click)="requestClose()">
							<span aria-hidden="true">×</span>
						</button>
					</header>
					<div mat-dialog-content class="flex-1 overflow-y-auto px-5 py-4 text-sm"><ng-content /></div>
					<footer mat-dialog-actions class="flex justify-end gap-2 border-t border-border px-5 py-4"><ng-content select="[sheetFooter]" /></footer>
				</aside>
			</div>
		}
	`,
})
export class SheetComponent {
	readonly side = input<SheetSide>("right");
	readonly size = input<SheetSize>("md");
	readonly open = input<boolean>(false);
	readonly title = input<string>("");
	readonly dismissible = input<boolean>(true);
	readonly backdrop = input<boolean>(true);
	readonly onOpenChange = output<boolean>();

	readonly titleId = `app-sheet-title-${Math.random().toString(36).slice(2, 8)}`;
	readonly panelClasses = computed(() => {
		const sizes: Record<SheetSize, string> = { sm: "max-w-[320px]", md: "max-w-[420px]", lg: "max-w-[560px]" };
		const sides: Record<SheetSide, string> = {
			right: `fixed inset-y-0 right-0 w-full ${sizes[this.size()]} animate-slide-in-right`,
			left: `fixed inset-y-0 left-0 w-full ${sizes[this.size()]} animate-slide-in-left`,
			bottom: `fixed inset-x-0 bottom-0 max-h-[60dvh] animate-slide-in-up`,
		};
		return `${sides[this.side()]} flex flex-col bg-surface shadow-2xl transition-transform duration-200 motion-reduce:transition-none motion-reduce:animate-none`;
	});

	requestClose(): void { if (this.dismissible()) this.onOpenChange.emit(false); }
	handleBackdrop(): void { this.requestClose(); }
	handleEscape(event: Event): void { if (this.open() && this.dismissible()) { event.preventDefault(); this.requestClose(); } }
}
