import {
	Component,
	ElementRef,
	computed,
	inject,
	input,
	linkedSignal,
	output,
	signal,
} from "@angular/core";

export type LanguageCode = "PT" | "EN";

const LOCALE_LABELS: Record<LanguageCode, string> = {
	PT: "Português (BR)",
	EN: "English",
};

@Component({
	selector: "app-language-selector",
	host: {
		class: "relative inline-block",
		"(document:click)": "handleDocumentClick($event)",
		"(document:keydown.escape)": "handleEscape()",
	},
	template: `
		<button
			type="button"
			data-language-trigger
			class="inline-flex items-center gap-2 rounded-md border border-border bg-surface text-foreground transition-all duration-150 hover:bg-neutral-100 active:scale-[0.98] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:hover:bg-neutral-800"
			[class]="
				compact()
					? 'h-9 min-w-[120px] justify-between px-3 text-sm'
					: 'h-10 w-[220px] justify-between px-3.5 text-sm'
			"
			[attr.aria-label]="'Language: ' + selectedLabel()"
			aria-haspopup="listbox"
			[attr.aria-expanded]="isOpen()"
			[attr.aria-controls]="isOpen() ? listboxId : null"
			(click)="toggle()"
			(keydown)="handleTriggerKeydown($event)"
		>
			<span class="flex min-w-0 items-center gap-2">
				<svg
					class="size-4 shrink-0 text-muted"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					aria-hidden="true"
				>
					<circle cx="12" cy="12" r="10" />
					<path d="M2 12h20M12 2a15.3 15.3 0 0 1 0 20M12 2a15.3 15.3 0 0 0 0 20" />
				</svg>
				<span class="truncate font-medium">{{ selectedLabel() }}</span>
			</span>
			<svg
				class="size-4 shrink-0 text-muted transition-transform duration-200 motion-reduce:transition-none"
				[class.rotate-180]="isOpen()"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				aria-hidden="true"
			>
				<path d="m6 9 6 6 6-6" />
			</svg>
		</button>

		@if (isOpen()) {
			<div
				[id]="listboxId"
				role="listbox"
				aria-label="Language"
				class="absolute left-0 top-full z-20 mt-1 min-w-full overflow-hidden rounded-md border border-border bg-surface-raised p-1 shadow-lg animate-pop motion-reduce:animate-none"
				(keydown)="handleListboxKeydown($event)"
			>
				@for (option of options(); track option; let index = $index) {
					<button
						type="button"
						role="option"
						[attr.aria-selected]="option === selected()"
						[attr.tabindex]="option === selected() ? 0 : -1"
						class="flex w-full items-center justify-between gap-2 rounded-sm px-2.5 py-2 text-left text-sm text-foreground transition-colors duration-150 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-primary dark:hover:bg-neutral-800"
						(click)="select(option)"
					>
						<span>{{ labelFor(option) }}</span>
						@if (option === selected()) {
							<svg
								class="size-4 shrink-0 text-primary"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								aria-hidden="true"
							>
								<path d="M20 6 9 17l-5-5" />
							</svg>
						}
					</button>
				}
			</div>
		}

		<p class="sr-only" aria-live="polite">{{ announcement() }}</p>
	`,
})
export class LanguageSelectorComponent {
	private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
	private readonly listboxCounter = ++languageListboxCounter;

	readonly value = input<LanguageCode>("EN");
	readonly options = input<LanguageCode[]>(["PT", "EN"]);
	readonly onOpenFocus = input<boolean>(true);
	readonly compact = input<boolean>(false);
	readonly open = input<boolean>(false);

	readonly valueChange = output<LanguageCode>();
	readonly openChange = output<boolean>();

	readonly selected = linkedSignal<LanguageCode>(() => this.value());
	readonly isOpen = linkedSignal<boolean>(() => this.open());
	readonly announcement = signal<string>("");
	readonly listboxId = `language-listbox-${this.listboxCounter}`;

	readonly selectedLabel = computed(() => this.labelFor(this.selected()));

	labelFor(code: LanguageCode): string {
		return LOCALE_LABELS[code] ?? code;
	}

	toggle(): void {
		if (this.isOpen()) {
			this.close(false);
		} else {
			this.isOpen.set(true);
			this.openChange.emit(true);
			if (this.onOpenFocus()) {
				queueMicrotask(() => this.focusSelectedOption());
			}
		}
	}

	select(option: LanguageCode): void {
		this.selected.set(option);
		this.announcement.set(`Language changed to ${this.labelFor(option)}`);
		this.valueChange.emit(option);
		this.isOpen.set(false);
		this.openChange.emit(false);
		this.focusTrigger();
	}

	private close(restoreFocus: boolean): void {
		this.isOpen.set(false);
		this.openChange.emit(false);
		if (restoreFocus) {
			this.focusTrigger();
		}
	}

	private optionElements(): HTMLButtonElement[] {
		return Array.from(
			this.host.nativeElement.querySelectorAll<HTMLButtonElement>(
				'[role="option"]',
			),
		);
	}

	private focusSelectedOption(): void {
		const items = this.optionElements();
		const selectedIndex = this.options().indexOf(this.selected());
		const target = items[selectedIndex >= 0 ? selectedIndex : 0];
		target?.focus();
	}

	private focusTrigger(): void {
		this.host.nativeElement
			.querySelector<HTMLButtonElement>("[data-language-trigger]")
			?.focus();
	}

	handleTriggerKeydown(event: KeyboardEvent): void {
		if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
			event.preventDefault();
			if (!this.isOpen()) {
				this.toggle();
			}
		}
		if (event.key === "Escape" && this.isOpen()) {
			event.preventDefault();
			this.close(true);
		}
	}

	handleListboxKeydown(event: KeyboardEvent): void {
		const items = this.optionElements();
		const currentIndex = items.indexOf(
			this.host.nativeElement.ownerDocument.activeElement as HTMLButtonElement,
		);
		if (event.key === "Escape") {
			event.preventDefault();
			this.close(true);
			return;
		}
		if (event.key === "ArrowDown" || event.key === "ArrowUp") {
			event.preventDefault();
			const delta = event.key === "ArrowDown" ? 1 : -1;
			const nextIndex = (currentIndex + delta + items.length) % items.length;
			items[nextIndex]?.focus();
		}
		if (event.key === "Home") {
			event.preventDefault();
			items[0]?.focus();
		}
		if (event.key === "End") {
			event.preventDefault();
			items[items.length - 1]?.focus();
		}
	}

	handleEscape(): void {
		if (this.isOpen()) {
			this.close(true);
		}
	}

	handleDocumentClick(event: MouseEvent): void {
		if (!this.isOpen()) {
			return;
		}
		const target = event.target as Node | null;
		if (target && !this.host.nativeElement.contains(target)) {
			this.close(false);
		}
	}
}

let languageListboxCounter = 0;
