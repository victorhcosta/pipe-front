import { Component, computed, input, output } from "@angular/core";
import { MatSidenavModule } from "@angular/material/sidenav";

export interface SidebarSection { id: string; label: string; icon: string; badge?: string | number; children?: SidebarSection[] }
export type SidebarLayout = "persistent" | "overlay";
export type SidebarWidth = "sm" | "md" | "lg";

@Component({
	selector: "app-sidebar",
	imports: [MatSidenavModule],
	host: { class: "block" },
	template: `
		<mat-sidenav-container class="h-full min-h-[320px] rounded-lg border border-border bg-surface">
			<mat-sidenav
				[opened]="true"
				mode="side"
				[class]="layout() === 'overlay' ? 'fixed left-0 top-0 z-50 shadow-xl' : ''"
				[style.width.px]="resolvedWidth()"
			>
				<nav [attr.aria-label]="ariaLabel()" class="flex h-full flex-col gap-2 p-4 transition-[width] duration-200 motion-reduce:transition-none">
					<button
						type="button"
						class="inline-flex size-9 items-center justify-center rounded-md bg-neutral-100 text-sm text-muted transition-all duration-150 hover:bg-neutral-200 active:scale-95 motion-reduce:transition-none"
						[attr.aria-expanded]="!collapsed()"
						aria-controls="sidebar-nav-list"
						[attr.aria-label]="collapsed() ? 'Expand sidebar' : 'Collapse sidebar'"
						(click)="onToggleCollapse.emit(!collapsed())"
					>
						<span aria-hidden="true">{{ collapsed() ? "›" : "‹" }}</span>
					</button>
					<ul id="sidebar-nav-list" class="flex flex-col gap-0.5">
						@for (section of sections(); track section.id) {
							<li>
								<button
									type="button"
									[class]="itemClasses(section)"
									[attr.aria-current]="activeSection() === section.id ? 'page' : null"
									[attr.aria-label]="collapsed() ? section.label : null"
									(click)="onNavigate.emit(section.id)"
								>
									<span class="w-4 text-center text-base" aria-hidden="true">{{ section.icon }}</span>
									@if (!collapsed()) {
										<span class="flex-1 text-left transition-opacity duration-150 motion-reduce:transition-none">{{ section.label }}</span>
										@if (section.badge !== undefined) { <span class="rounded-full bg-red-100 px-2 py-0.5 text-[11px] font-semibold text-danger-text">{{ section.badge }}</span> }
									}
								</button>
							</li>
						}
					</ul>
				</nav>
			</mat-sidenav>
			<mat-sidenav-content class="p-4"><ng-content /></mat-sidenav-content>
		</mat-sidenav-container>
	`,
})
export class SidebarComponent {
	readonly layout = input<SidebarLayout>("persistent");
	readonly width = input<SidebarWidth>("md");
	readonly collapsed = input<boolean>(false);
	readonly activeSection = input<string>("");
	readonly sections = input<SidebarSection[]>([
		{ id: "home", label: "Início", icon: "⌂" }, { id: "idp", label: "IDP", icon: "◎" },
		{ id: "metas", label: "Metas", icon: "◈" }, { id: "reflexao", label: "Reflexão", icon: "✦" },
		{ id: "revisao", label: "Revisão", icon: "▣" }, { id: "notificacoes", label: "Notificações", icon: "◔", badge: 3 },
	]);
	readonly ariaLabel = input<string>("Main navigation");
	readonly onNavigate = output<string>();
	readonly onToggleCollapse = output<boolean>();

	readonly resolvedWidth = computed(() => this.collapsed() ? 72 : ({ sm: 220, md: 260, lg: 320 })[this.width()]);
	itemClasses(section: SidebarSection): string {
		const active = this.activeSection() === section.id;
		return `relative flex h-10 w-full items-center gap-3 rounded-md px-2 text-sm transition-all duration-150 hover:bg-neutral-100 active:scale-[0.99] motion-reduce:transition-none motion-reduce:active:scale-100 ${this.collapsed() ? "justify-center" : ""} ${active ? "before:absolute before:inset-y-1 before:left-0 before:w-[3px] before:rounded-full before:bg-primary font-semibold text-foreground" : "text-muted"}`;
	}
}
