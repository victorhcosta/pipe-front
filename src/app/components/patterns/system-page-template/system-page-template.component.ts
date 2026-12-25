import { Component, computed, input, output } from "@angular/core";

export type SystemPageCode = 404 | 500;

@Component({
	selector: "app-system-page-template",
	host: { class: "block" },
	template: `
		<div class="flex min-h-[480px] flex-col rounded-lg border border-border bg-background">
			<header class="flex h-16 items-center border-b border-border bg-surface px-6"><ng-content select="[headerSlot]">Guiar</ng-content></header>
			<main class="flex flex-1 items-center justify-center px-6 py-12">
				<div [class]="contentClasses()" class="animate-enter">
					@if (code() === 404) {
						<div class="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
							<div class="flex h-40 w-40 shrink-0 items-center justify-center rounded-2xl border border-border bg-emerald-50 text-5xl transition-transform duration-300 hover:scale-105 motion-reduce:transition-none" aria-hidden="true">✦</div>
							<div>
								<p class="font-display text-6xl font-bold text-primary">404</p>
								<h1 class="mt-2 font-display text-2xl font-semibold text-foreground">{{ title() || "Página não encontrada" }}</h1>
								<p class="mt-2 max-w-md text-sm leading-6 text-muted">{{ description() || "O endereço que você tentou acessar não existe ou foi movido." }}</p>
								@if (actionLabel()) {
									<button type="button" class="mt-5 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all duration-150 hover:bg-primary-hover active:scale-[0.98] motion-reduce:transition-none" (click)="onAction.emit()">{{ actionLabel() }}</button>
								}
							</div>
						</div>
					} @else {
						<div class="flex flex-col items-center gap-5 text-center">
							<p class="font-display text-6xl font-bold text-danger-text">500</p>
							<h1 class="font-display text-2xl font-semibold text-foreground">{{ title() || "Algo deu errado" }}</h1>
							<p class="max-w-md text-sm leading-6 text-muted">{{ description() || "Não foi possível concluir a ação. Tente novamente em instantes." }}</p>
							@if (actionLabel()) {
								<button type="button" class="rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all duration-150 hover:bg-primary-hover active:scale-[0.98] motion-reduce:transition-none" (click)="onAction.emit()">{{ actionLabel() }}</button>
							}
							<div class="flex h-32 w-32 items-center justify-center rounded-2xl border border-border bg-neutral-100 text-4xl transition-transform duration-300 hover:rotate-3 motion-reduce:transition-none" aria-hidden="true">◌</div>
						</div>
					}
				</div>
			</main>
			<footer class="flex h-14 items-center justify-center border-t border-border bg-surface text-xs text-muted">
				<ng-content select="[footerSlot]">© 2026 Guiar</ng-content>
			</footer>
		</div>
	`,
})
export class SystemPageTemplateComponent {
	readonly code = input<SystemPageCode>(404);
	readonly statusCode = input<SystemPageCode>(404);
	readonly title = input<string>("");
	readonly description = input<string>("");
	readonly actionLabel = input<string>("Voltar ao início");
	readonly contentMaxWidth = input<960 | "inherit">(960);
	readonly footer = input<"slim" | "full">("slim");
	readonly onAction = output<void>();

	readonly resolvedCode = computed(() => this.statusCode() || this.code());
	readonly contentClasses = computed(() => this.contentMaxWidth() === "inherit" ? "w-full" : "mx-auto w-full max-w-3xl");
}
