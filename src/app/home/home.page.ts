import { Component, computed, effect, inject, signal } from "@angular/core";
import { RouterLink } from "@angular/router";
import { TranslatePipe } from "@ngx-translate/core";

import { TranslationService } from "../core/i18n/translation.service";
import { SUPPORTED_LANGUAGES, LABELS } from "../core/i18n/languages";

export type ApplicationState =
	| "draft"
	| "applied"
	| "in-review"
	| "interview"
	| "technical-test"
	| "offer"
	| "archived"
	| "rejected"
	| "withdrawn"
	| "hired";

export interface Application {
	id: string;
	company: string;
	position: string;
	state: ApplicationState;
	appliedAt: string;
	nextStep?: string;
}

const STATE_LABELS: Record<ApplicationState, string> = {
	draft: "Rascunho",
	applied: "Aplicada",
	"in-review": "Em análise",
	interview: "Entrevista",
	"technical-test": "Teste técnico",
	offer: "Oferta",
	archived: "Arquivada",
	rejected: "Rejeitada",
	withdrawn: "Desistiu",
	hired: "Contratado",
};

const STATE_COLORS: Record<ApplicationState, string> = {
	draft: "state-draft",
	applied: "state-applied",
	"in-review": "state-in-review",
	interview: "state-interview",
	"technical-test": "state-technical-test",
	offer: "state-offer",
	archived: "state-archived",
	rejected: "state-rejected",
	withdrawn: "state-withdrawn",
	hired: "state-hired",
};

@Component({
	selector: "app-home",
	imports: [RouterLink, TranslatePipe],
	templateUrl: "./home.page.html",
	styleUrl: "./home.page.css",
})
export class HomePage {
	private readonly translation = inject(TranslationService);

	protected readonly applications = signal<Application[]>([
		{
			id: "1",
			company: "TechSolutions",
			position: "Frontend Engineer",
			state: "interview",
			appliedAt: "2026-12-10",
			nextStep: "Entrevista técnica na próxima semana",
		},
		{
			id: "2",
			company: "DataFlow",
			position: "Full Stack Developer",
			state: "applied",
			appliedAt: "2026-12-15",
			nextStep: "Aguardando retorno",
		},
		{
			id: "3",
			company: "CloudNative",
			position: "Senior Angular Developer",
			state: "in-review",
			appliedAt: "2026-12-18",
			nextStep: "Revisão do currículo",
		},
		{
			id: "4",
			company: "StartupX",
			position: "Product Designer",
			state: "draft",
			appliedAt: "2026-12-20",
			nextStep: "Finalizar candidatura",
		},
		{
			id: "5",
			company: "DevCorp",
			position: "Backend Engineer",
			state: "rejected",
			appliedAt: "2026-11-28",
			nextStep: undefined,
		},
		{
			id: "6",
			company: "ScaleUp",
			position: "Mobile Developer",
			state: "offer",
			appliedAt: "2026-12-01",
			nextStep: "Assinatura do contrato",
		},
	]);

	protected readonly showEmptyState = computed(
		() => this.applications().length === 0,
	);

	protected readonly stateCounts = computed(() => {
		const counts: Record<ApplicationState, number> = {
			draft: 0,
			applied: 0,
			"in-review": 0,
			interview: 0,
			"technical-test": 0,
			offer: 0,
			archived: 0,
			rejected: 0,
			withdrawn: 0,
			hired: 0,
		};
		for (const app of this.applications()) {
			counts[app.state] = (counts[app.state] ?? 0) + 1;
		}
		return counts;
	});

	protected readonly totalApplications = computed(
		() => this.applications().length,
	);

	protected readonly activeApplications = computed(() =>
		this.applications().filter(
			(a) =>
				a.state !== "archived" &&
				a.state !== "rejected" &&
				a.state !== "withdrawn" &&
				a.state !== "hired",
		).length,
	);

	protected readonly statCards = computed(() => {
		const counts = this.stateCounts();
		return [
			{
				key: "draft",
				label: "Rascunhos",
				count: counts.draft,
				subtitle: "Ainda não enviadas",
				color: "bg-state-draft",
			},
			{
				key: "applied",
				label: "Aplicadas",
				count: counts.applied,
				subtitle: "Enviadas, aguardando retorno",
				color: "bg-state-applied",
			},
			{
				key: "interview",
				label: "Entrevistas",
				count: counts.interview,
				subtitle: "Próximas etapas agendadas",
				color: "bg-state-interview",
			},
			{
				key: "offer",
				label: "Ofertas",
				count: counts.offer,
				subtitle: "Propostas recebidas",
				color: "bg-state-offer",
			},
		];
	});

	protected readonly recentApplications = computed(() =>
		this.applications()
			.slice()
			.sort(
				(a, b) =>
					new Date(b.appliedAt).getTime() -
					new Date(a.appliedAt).getTime(),
			)
			.slice(0, 5),
	);

	protected readonly onStatEnter = (key: string) => {
		// Micro-interação: pode disparar um efeito visual adicional se necessário
		void key;
	};

	protected readonly onStatLeave = (key: string) => {
		void key;
	};

	constructor() {
		effect(() => {
			// Animação de entrada: marca o DOM como pronto para entrar
			if (
				typeof requestAnimationFrame === "undefined" ||
				typeof document === "undefined"
			) {
				return;
			}
			requestAnimationFrame(() => {
				document.body.classList.add("anim-ready");
			});
		});
	}

	protected readonly stateLabel = (state: ApplicationState) =>
		STATE_LABELS[state];

	protected readonly stateColor = (state: ApplicationState) =>
		STATE_COLORS[state];

	protected readonly trackById = (_index: number, item: Application) =>
		item.id;

	/** Idiomas suportados para o seletor de idioma. */
	protected readonly supportedLanguages = SUPPORTED_LANGUAGES;

	/** Label legível de cada idioma. */
	protected readonly languageLabels = LABELS;

	/** Idioma atualmente ativo (reativo). */
	protected readonly currentLang = this.translation.currentLang;

	/** Altera o idioma da aplicação. */
	protected async setLanguage(lang: string): Promise<void> {
		await this.translation.setLanguage(lang);
	}
}
