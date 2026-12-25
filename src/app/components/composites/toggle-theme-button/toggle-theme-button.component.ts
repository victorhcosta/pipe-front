import { Component, computed, input, output } from "@angular/core";

export type ThemeValue = "light" | "system" | "dark";
export type ThemeButtonType = "icon-only" | "icon + label" | "segmented";

@Component({
	selector: "app-toggle-theme-button",
	host: { class: "inline-block" },
	template: `
		@if (type() === "segmented") {
			<div role="radiogroup" [attr.aria-label]="groupLabel()" class="inline-flex items-center gap-1 rounded-lg bg-neutral-100 p-1">
				@for (option of options; track option.value) {
					<button
						type="button"
						role="radio"
						[attr.aria-checked]="theme() === option.value"
						[disabled]="disabled()"
						[class]="segmentClasses(option.value)"
						(click)="select(option.value)"
					>
						<span aria-hidden="true">{{ option.icon }}</span>
						<span>{{ option.label }}</span>
					</button>
				}
			</div>
		} @else {
			<button
				type="button"
				[attr.aria-pressed]="theme() === 'dark'"
				[attr.aria-label]="accessibleName()"
				[disabled]="disabled()"
				[class]="buttonClasses()"
				(click)="toggle()"
			>
				<span class="transition-transform duration-200 motion-reduce:transition-none" [class.rotate-12]="theme() === 'dark'" aria-hidden="true">{{ iconGlyph() }}</span>
				@if (type() === "icon + label") { <span>{{ accessibleName() }}</span> }
			</button>
		}
	`,
})
export class ToggleThemeButtonComponent {
	readonly type = input<ThemeButtonType>("icon-only");
	readonly theme = input<ThemeValue>("system");
	readonly size = input<"sm" | "default">("default");
	readonly accessibleName = input<string>("Switch to dark");
	readonly groupLabel = input<string>("Theme");
	readonly disabled = input<boolean>(false);
	readonly icon = input<string>("");
	readonly onThemeChange = output<ThemeValue>();

	readonly options: { value: ThemeValue; label: string; icon: string }[] = [
		{ value: "light", label: "Light", icon: "☀" },
		{ value: "system", label: "System", icon: "▣" },
		{ value: "dark", label: "Dark", icon: "☾" },
	];
	readonly iconGlyph = computed(() => this.theme() === "dark" ? "☀" : "☾");
	readonly buttonClasses = computed(() => {
		const height = this.size() === "sm" ? "h-8 px-2 text-xs rounded-sm" : "h-10 px-2.5 text-sm rounded-md";
		return `inline-flex items-center gap-2 border border-border bg-surface font-semibold text-foreground transition-all duration-150 hover:bg-neutral-100 active:scale-95 disabled:opacity-50 motion-reduce:transition-none motion-reduce:hover:scale-100 ${height}`;
	});
	segmentClasses(value: ThemeValue): string {
		const selected = this.theme() === value;
		return `inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-all duration-200 motion-reduce:transition-none ${selected ? "bg-surface shadow-sm text-foreground" : "bg-transparent text-muted hover:text-foreground"}`;
	}
	toggle(): void {
		if (this.disabled()) return;
		const next: ThemeValue = this.theme() === "dark" ? "light" : "dark";
		this.onThemeChange.emit(next);
	}
	select(value: ThemeValue): void { if (!this.disabled()) this.onThemeChange.emit(value); }
}
