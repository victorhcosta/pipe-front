import { Component, computed, input, output } from "@angular/core";

export type FormLayout = "single" | "two" | "inline";
export type FormComposition = "fields" | "fieldsets" | "error-summary" | "sticky-actions";

@Component({
	selector: "app-form",
	host: { class: "block" },
	template: `
		<form
			[attr.method]="method()"
			[attr.novalidate]="noValidate() ? '' : null"
			[attr.aria-busy]="loading() || null"
			[class]="containerClasses()"
			(submit)="handleSubmit($event)"
		>
			@if (title() || description()) {
				<header class="mb-4">
					@if (title()) { <h2 class="font-display text-xl font-semibold text-foreground">{{ title() }}</h2> }
					@if (description()) { <p class="mt-1 text-sm text-muted">{{ description() }}</p> }
				</header>
			}
			@if (error() && (composition() === "error-summary" || error())) {
				<div role="alert" class="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-danger-text transition-all duration-200 motion-reduce:transition-none">
					{{ error() }}
				</div>
			}
			<div [class]="fieldsClasses()">
				<ng-content />
			</div>
			<div [class]="actionsClasses()">
				<button type="button" class="rounded-md border border-border bg-transparent px-4 py-2.5 text-sm font-semibold text-foreground transition-all duration-150 hover:bg-neutral-100 active:scale-[0.98] motion-reduce:transition-none" [disabled]="disabled() || loading()" (click)="onCancel.emit()">{{ cancelLabel() }}</button>
				<button type="submit" class="rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all duration-150 hover:bg-primary-hover active:scale-[0.98] disabled:opacity-60 motion-reduce:transition-none motion-reduce:active:scale-100" [disabled]="disabled() || loading()">{{ loading() ? submitLoadingLabel() : submitLabel() }}</button>
			</div>
		</form>
	`,
})
export class FormComponent {
	readonly method = input<"get" | "post">("post");
	readonly noValidate = input<boolean>(false);
	readonly layout = input<FormLayout>("single");
	readonly composition = input<FormComposition>("fields");
	readonly title = input<string>("");
	readonly description = input<string>("");
	readonly submitLabel = input<string>("Save");
	readonly submitLoadingLabel = input<string>("Saving…");
	readonly cancelLabel = input<string>("Cancel");
	readonly disabled = input<boolean>(false);
	readonly loading = input<boolean>(false);
	readonly error = input<string>("");
	readonly onSubmit = output<SubmitEvent>();
	readonly onCancel = output<void>();

	readonly containerClasses = computed(() => `rounded-lg border border-border bg-surface p-6 ${this.disabled() ? "opacity-60" : ""}`);
	readonly fieldsClasses = computed(() => {
		const layouts: Record<FormLayout, string> = {
			single: "grid grid-cols-1 gap-4",
			two: "grid grid-cols-1 gap-4 sm:grid-cols-2",
			inline: "flex flex-col gap-3",
		};
		return layouts[this.layout()];
	});
	readonly actionsClasses = computed(() => {
		const base = "mt-6 flex items-center justify-end gap-2";
		return this.composition() === "sticky-actions" ? `${base} sticky bottom-0 -mx-6 -mb-6 border-t border-border bg-neutral-100 px-6 py-4` : base;
	});

	handleSubmit(event: SubmitEvent): void {
		event.preventDefault();
		if (this.disabled() || this.loading()) return;
		this.onSubmit.emit(event);
	}
}
