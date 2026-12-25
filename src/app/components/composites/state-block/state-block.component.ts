import { Component, computed, input, output } from "@angular/core";

export type StateBlockTone = "loading" | "empty" | "error";

@Component({
	selector: "app-state-block",
	host: { class: "block animate-enter" },
	template: `
		<section [attr.role]="tone() === 'loading' || tone() === 'error' ? 'status' : 'status'" aria-live="polite" class="flex flex-col items-center justify-center gap-3 rounded-lg border border-border bg-surface px-6 py-10 text-center transition-shadow duration-200 hover:shadow-sm motion-reduce:transition-none">
			<span class="inline-flex size-12 items-center justify-center rounded-full bg-neutral-100 text-2xl text-muted" aria-hidden="true" [class.animate-spin]="tone() === 'loading'">
				{{ iconGlyph() }}
			</span>
			<h2 class="font-display text-xl font-semibold text-foreground">{{ resolvedTitle() }}</h2>
			<p class="max-w-md text-base leading-6 text-muted">{{ resolvedDescription() }}</p>
			@if (tone() !== "loading" && actionLabel()) {
				<button type="button" class="mt-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all duration-150 hover:bg-primary-hover active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100" (click)="onAction.emit()">{{ actionLabel() }}</button>
			}
		</section>
	`,
})
export class StateBlockComponent {
	readonly tone = input<StateBlockTone>("empty");
	readonly title = input<string>("");
	readonly description = input<string>("");
	readonly icon = input<string>("");
	readonly actionLabel = input<string>("");
	readonly onAction = output<void>();

	readonly iconGlyph = computed(() => this.icon() || ({ loading: "◌", empty: "▤", error: "!" })[this.tone()]);
	readonly resolvedTitle = computed(() => this.title() || ({ loading: "Loading...", empty: "Nothing here yet", error: "Something went wrong" })[this.tone()]);
	readonly resolvedDescription = computed(() => this.description() || ({ loading: "Please wait while we load the content.", empty: "Start by creating your first item.", error: "Try again in a moment." })[this.tone()]);
}
