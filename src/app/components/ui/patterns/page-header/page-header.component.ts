import { Component, computed, input, output } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatToolbarModule } from "@angular/material/toolbar";

export interface HeaderNavItem { id: string; label: string }
export type PageHeaderType = "public" | "app" | "minimal";

@Component({
	selector: "app-page-header",
	imports: [MatToolbarModule, MatButtonModule],
	host: { class: "block" },
	template: `
		<header [class]="headerClasses()">
			<mat-toolbar [class]="toolbarClasses()">
				<div class="flex w-full items-center gap-4">
					@if (type() !== "minimal") {
						<a href="/" class="font-display text-xl font-bold tracking-tight text-foreground transition-opacity duration-150 hover:opacity-80 motion-reduce:transition-none">Guiar</a>
					}
					@if (type() === "public") {
						<nav class="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
							@for (item of navItems(); track item.id) {
								<a [href]="'#' + item.id" class="rounded-md px-3 py-2 text-sm font-semibold text-muted transition-colors duration-150 hover:bg-neutral-100 hover:text-foreground motion-reduce:transition-none" [attr.aria-current]="activeItem() === item.id ? 'page' : null" (click)="onNavigate.emit(item.id)">{{ item.label }}</a>
							}
						</nav>
					}
					@if (type() === "app") {
						<nav aria-label="Breadcrumb" class="flex items-center gap-1 text-sm">
							@for (crumb of breadcrumb(); track crumb; let last = $last) {
								@if (!last) { <span class="text-muted">{{ crumb }} /</span> } @else { <span class="font-semibold text-foreground" aria-current="page">{{ crumb }}</span> }
							}
						</nav>
					}
					@if (idpContext()) {
						<span class="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-primary">◎ My IDP</span>
					}
					<div class="ml-auto flex items-center gap-2">
						@if (type() === "app" && search()) {
							<input type="search" class="hidden rounded-md border border-border bg-background px-3 py-1.5 text-sm text-foreground outline-none transition-shadow duration-150 focus:ring-2 focus:ring-primary/30 md:block" placeholder="Search…" aria-label="Search" (input)="onSearch.emit($any($event.target).value)" />
						}
						@if (type() === "public") {
							<a href="/sign-in" class="rounded-md px-3 py-2 text-sm font-semibold text-muted transition-colors duration-150 hover:text-foreground motion-reduce:transition-none">Sign in</a>
							<a href="/sign-up" class="rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all duration-150 hover:bg-primary-hover active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100">Get started</a>
						}
						@if (type() === "app" && quickAction()) {
							<button type="button" class="rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground transition-all duration-150 hover:bg-primary-hover active:scale-[0.98] motion-reduce:transition-none" (click)="onQuickAction.emit()">+ New goal</button>
						}
						@if (notifications()) {
							<button type="button" class="relative rounded-md p-2 text-muted transition-colors duration-150 hover:bg-neutral-100 motion-reduce:transition-none" aria-label="Notifications" (click)="onNotifications.emit()">
								◎<span class="absolute right-1 top-1 size-2 rounded-full bg-danger"></span>
							</button>
						}
						@if (accountMenu() || type() === "minimal") {
							<button type="button" class="size-8 rounded-full bg-emerald-100 text-xs font-semibold text-primary transition-transform duration-150 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100" aria-label="Account menu" (click)="onAccount.emit()">AC</button>
						}
						@if (mobileMenu()) {
							<button type="button" class="rounded-md p-2 text-muted transition-colors duration-150 hover:bg-neutral-100 md:hidden motion-reduce:transition-none" [attr.aria-expanded]="menuOpen()" aria-label="Open menu" (click)="onMenuToggle.emit()">☰</button>
						}
					</div>
				</div>
			</mat-toolbar>
		</header>
	`,
})
export class PageHeaderComponent {
	readonly type = input<PageHeaderType>("public");
	readonly sticky = input<boolean>(false);
	readonly scrolled = input<boolean>(false);
	readonly idpContext = input<boolean>(false);
	readonly notifications = input<boolean>(false);
	readonly accountMenu = input<boolean>(false);
	readonly activeItem = input<string>("");
	readonly mobileMenu = input<boolean>(false);
	readonly menuOpen = input<boolean>(false);
	readonly search = input<boolean>(true);
	readonly quickAction = input<boolean>(true);
	readonly navItems = input<HeaderNavItem[]>([
		{ id: "product", label: "Product" }, { id: "start", label: "Start guide" }, { id: "faq", label: "FAQ" },
	]);
	readonly breadcrumb = input<string[]>(["Home", "IDP", "Goals"]);
	readonly onNavigate = output<string>();
	readonly onSearch = output<string>();
	readonly onMenuToggle = output<void>();
	readonly onNotifications = output<void>();
	readonly onAccount = output<void>();
	readonly onQuickAction = output<void>();

	readonly headerClasses = computed(() => `${this.sticky() ? "sticky top-0 z-30" : ""} ${this.scrolled() ? "shadow-sm" : ""} border-b border-border bg-surface transition-shadow duration-200 motion-reduce:transition-none`);
	readonly toolbarClasses = computed(() => `min-h-16 px-6 transition-all duration-200 motion-reduce:transition-none ${this.scrolled() ? "border-b-2 border-neutral-300" : ""}`);
}
