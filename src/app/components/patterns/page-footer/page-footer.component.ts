import { Component, computed, input } from "@angular/core";

export interface FooterColumn { title: string; links: { label: string; href: string }[] }
export type PageFooterType = "full" | "compact" | "minimal";

@Component({
	selector: "app-page-footer",
	host: { class: "block" },
	template: `
		<footer class="rounded-md border border-border bg-surface px-8 py-8 text-sm transition-colors duration-200 motion-reduce:transition-none">
			@if (type() === "full") {
				<div class="flex flex-col gap-8 md:flex-row">
					@if (brand() === "text") {
						<div class="max-w-60">
							<p class="font-display text-2xl font-extrabold text-foreground">Guiar</p>
							<p class="mt-2 text-[13px] leading-5 text-muted">Seu plano de desenvolvimento de carreira, com metas, evidências e revisões em um só lugar.</p>
						</div>
					}
					@if (composition() === "links") {
						<div class="grid flex-1 grid-cols-1 gap-6 sm:grid-cols-3">
							@for (column of columns(); track column.title) {
								<nav [attr.aria-label]="column.title">
									<h2 class="text-[13px] font-bold text-foreground">{{ column.title }}</h2>
									<ul class="mt-3 space-y-2">
										@for (link of column.links; track link.label) {
											<li><a [href]="link.href" class="text-[13px] text-muted transition-colors duration-150 hover:text-primary motion-reduce:transition-none">{{ link.label }}</a></li>
										}
									</ul>
								</nav>
							}
						</div>
					}
				</div>
				<div class="my-6 h-px bg-neutral-200"></div>
			}
			<div class="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
				@if (locale()) {
					<button type="button" class="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs font-semibold text-foreground transition-all duration-150 hover:bg-neutral-100 active:scale-[0.98] motion-reduce:transition-none">
						<span aria-hidden="true">◎</span><span>{{ locale() }}</span><span aria-hidden="true">⌄</span>
					</button>
				}
				<p class="text-xs text-muted">{{ legal() }}</p>
			</div>
		</footer>
	`,
})
export class PageFooterComponent {
	readonly type = input<PageFooterType>("full");
	readonly composition = input<"links" | "locale">("links");
	readonly brand = input<"text" | "hidden">("text");
	readonly columns = input<FooterColumn[]>([
		{ title: "Produto", links: [{ label: "Início", href: "/" }, { label: "IDP", href: "/idp" }, { label: "Metas", href: "/goals" }] },
		{ title: "Recursos", links: [{ label: "FAQ", href: "/faq" }, { label: "Guia de início", href: "/guide" }] },
		{ title: "Legal", links: [{ label: "Termos de Uso", href: "/terms" }, { label: "Privacidade", href: "/privacy" }] },
	]);
	readonly locale = input<string>("Português (BR)");
	readonly legal = input<string>("© 2026 Guiar");

	readonly layoutClasses = computed(() => this.type() === "compact" ? "flex items-center justify-between gap-4" : "flex flex-col gap-4");
}
