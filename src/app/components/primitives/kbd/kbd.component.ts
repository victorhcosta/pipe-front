import { NgTemplateOutlet } from "@angular/common";
import { Component, computed, input } from "@angular/core";

export type KbdType = "key" | "combo";
export type KbdAppearance = "caps" | "flat" | "outline";
export type KbdSize = "sm" | "default" | "lg";

const ICON_GLYPHS: Record<string, string> = {
	command: "⌘",
	cmd: "⌘",
	shift: "⇧",
	enter: "⏎",
	return: "⏎",
	alt: "⌥",
	option: "⌥",
	escape: "Esc",
	esc: "Esc",
	arrowup: "↑",
	arrowdown: "↓",
	arrowleft: "←",
	arrowright: "→",
};

const ICON_LABELS: Record<string, string> = {
	command: "Command",
	cmd: "Command",
	shift: "Shift",
	enter: "Enter",
	return: "Enter",
	alt: "Alt",
	option: "Option",
	escape: "Escape",
	esc: "Escape",
	arrowup: "Arrow up",
	arrowdown: "Arrow down",
	arrowleft: "Arrow left",
	arrowright: "Arrow right",
};

@Component({
	selector: "app-kbd",
	host: { class: "inline-flex" },
	imports: [NgTemplateOutlet],
	template: `
		@if (element() === "span") {
			<span
				[class]="rootClasses()"
				[attr.aria-label]="rootAriaLabel()"
				[attr.aria-disabled]="disabled() ? 'true' : null"
			>
				<ng-container [ngTemplateOutlet]="content" />
			</span>
		} @else {
			<kbd
				[class]="rootClasses()"
				[attr.aria-label]="rootAriaLabel()"
				[attr.aria-disabled]="disabled() ? 'true' : null"
			>
				<ng-container [ngTemplateOutlet]="content" />
			</kbd>
		}

		<ng-template #content>
			@if (type() === "combo") {
				@for (key of comboKeys(); track $index) {
					@if (!$first) {
						<span
							class="px-0.5 text-xs text-neutral-400"
							aria-hidden="true"
						>
							{{ separator() }}
						</span>
					}
					<span [class]="keycapClasses()">{{ key }}</span>
				}
			} @else {
				@if (icon()) {
					<span [class]="iconClasses()" aria-hidden="true">
						{{ iconGlyph() }}
					</span>
				}
				@if (children()) {
					<span>{{ children() }}</span>
				}
			}
		</ng-template>
	`,
})
export class KbdComponent {
	readonly type = input<KbdType>("key");
	readonly appearance = input<KbdAppearance>("caps");
	readonly size = input<KbdSize>("default");
	readonly children = input<string>("");
	readonly icon = input<string>("");
	readonly separator = input<string>("+");
	readonly pressed = input<boolean>(false);
	readonly disabled = input<boolean>(false);
	readonly element = input<"kbd" | "span">("kbd", { alias: "as" });

	readonly comboKeys = computed(() => {
		if (this.type() !== "combo") return [];
		const sep = this.separator();
		if (!sep) return [this.children()].filter(Boolean);
		return this.children()
			.split(sep)
			.map((key) => key.trim())
			.filter(Boolean);
	});

	readonly iconGlyph = computed(() => {
		const key = this.icon().toLowerCase();
		return ICON_GLYPHS[key] ?? this.icon();
	});

	readonly iconLabel = computed(() => {
		const key = this.icon().toLowerCase();
		return ICON_LABELS[key] ?? this.icon();
	});

	readonly rootAriaLabel = computed(() => {
		if (this.type() === "combo") {
			const keys = this.comboKeys();
			if (!keys.length) return null;
			return keys
				.map((key) => {
					const mapped = ICON_LABELS[key.toLowerCase()];
					return mapped ?? key;
				})
				.join(" ");
		}
		if (this.icon() && !this.children()) {
			return this.iconLabel();
		}
		return null;
	});

	readonly rootClasses = computed(() => {
		if (this.type() === "combo") {
			return "inline-flex items-center font-mono";
		}
		return this.keycapClasses();
	});

	readonly keycapClasses = computed(() => {
		const appearanceClasses: Record<KbdAppearance, string> = {
			caps: "border border-border bg-surface shadow-sm",
			flat: "border border-transparent bg-disabled-surface",
			outline: "border border-border bg-transparent",
		};
		const sizeClasses: Record<KbdSize, string> = {
			sm: "px-[5px] py-px text-[11px]",
			default: "px-1.5 py-0.5 text-xs",
			lg: "px-2.5 py-1 text-sm",
		};

		const stateClasses = this.disabled()
			? "cursor-not-allowed border border-border bg-transparent text-neutral-400 opacity-70 shadow-none"
			: this.pressed()
				? "border border-border bg-disabled-surface text-muted shadow-none"
				: `text-muted ${appearanceClasses[this.appearance()]}`;

		return [
			"inline-flex items-center justify-center gap-1 rounded-sm font-mono font-semibold leading-none transition-shadow duration-100",
			sizeClasses[this.size()],
			stateClasses,
		].join(" ");
	});

	readonly iconClasses = computed(() => {
		const sizeClasses: Record<KbdSize, string> = {
			sm: "text-[12px]",
			default: "text-[14px]",
			lg: "text-[16px]",
		};
		return `${sizeClasses[this.size()]} leading-none`;
	});
}
