import { Component, computed, input, output } from "@angular/core";

export type MessageType = "direct" | "system";
export type MessageSize = "default" | "sm";
export type MessageState = "unread" | "read" | "muted" | "selected";

@Component({
	selector: "app-message",
	host: { class: "block" },
	template: `
		@if (grouping() === "header") {
			<p
				class="px-4 pb-1 pt-3 text-xs font-semibold uppercase tracking-wide text-muted"
			>
				{{ groupingLabel() }}
			</p>
		}

		<li
			class="group relative flex items-start gap-3 transition-colors duration-150 ease-out motion-reduce:transition-none"
			[class]="rowClasses()"
			[attr.aria-current]="state() === 'selected' ? 'true' : null"
		>
			<button
				type="button"
				class="flex w-full min-w-0 items-start gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
				[attr.aria-label]="rowLabel()"
				(click)="onOpen.emit()"
			>
				@if (state() === "unread") {
					<span
						class="mt-2 size-2 shrink-0 rounded-full bg-primary"
						aria-hidden="true"
					></span>
				} @else {
					<span class="mt-2 size-2 shrink-0" aria-hidden="true"></span>
				}

				@if (type() === "system") {
					<span
						class="flex shrink-0 items-center justify-center rounded-full bg-info/10 text-info-text"
						[class]="size() === 'sm' ? 'size-8' : 'size-10'"
						aria-hidden="true"
					>
						<svg
							[class]="size() === 'sm' ? 'size-4' : 'size-5'"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							aria-hidden="true"
						>
							<path d="m3 11 18-5v12L3 14v-3z" />
							<path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
						</svg>
					</span>
				} @else {
					<span
						class="flex shrink-0 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary"
						[class]="
							size() === 'sm'
								? 'size-8 text-xs'
								: 'size-10 text-sm'
						"
						aria-hidden="true"
					>
						{{ initials() }}
					</span>
				}

				<span class="min-w-0 flex-1">
					<span class="flex items-baseline gap-1.5">
						<span
							class="truncate"
							[class]="
								size() === 'sm' ? 'text-[13px]' : 'text-sm'
							"
							[class.font-bold]="state() === 'unread'"
							[class.font-semibold]="state() !== 'unread'"
						>
							{{ sender() }}
						</span>
						@if (role()) {
							<span
								class="truncate text-muted"
								[class]="size() === 'sm' ? 'text-[11px]' : 'text-xs'"
							>
								· {{ role() }}
							</span>
						}
					</span>

					<span
						class="mt-0.5 block truncate text-muted"
						[class]="size() === 'sm' ? 'text-xs' : 'text-[13px]'"
					>
						{{ preview() }}
					</span>

					@if (attachment()) {
						<span
							class="mt-1.5 inline-flex max-w-full items-center gap-1.5 rounded-sm border border-border bg-surface px-2 py-1 text-xs text-muted"
						>
							<svg
								class="size-3.5 shrink-0"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								aria-hidden="true"
							>
								<path
									d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"
								/>
							</svg>
							<span class="truncate">{{ attachmentName() }}</span>
						</span>
					}
				</span>

				<time
					class="shrink-0 font-semibold text-muted"
					[class]="size() === 'sm' ? 'text-[11px]' : 'text-xs'"
					[attr.datetime]="datetime()"
				>
					{{ timestamp() }}
				</time>
			</button>

			@if (actions() === "hover") {
				<div
					class="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-1 rounded-md bg-surface px-1 opacity-0 shadow-sm transition-opacity duration-150 group-focus-within:opacity-100 group-hover:opacity-100 motion-reduce:transition-none"
				>
					<button
						type="button"
						class="rounded-sm p-1.5 text-muted transition-colors duration-150 hover:bg-neutral-100 hover:text-foreground active:scale-95 focus-visible:outline-2 focus-visible:outline-primary motion-reduce:transition-none dark:hover:bg-neutral-800"
						aria-label="Responder"
						(click)="onReply.emit()"
					>
						<svg
							class="size-4"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							aria-hidden="true"
						>
							<path d="M9 17H7A5 5 0 0 1 7 7h8" />
							<polyline points="12 7 16 3 20 7" />
							<path d="M16 3v14" />
						</svg>
					</button>
					<button
						type="button"
						class="rounded-sm p-1.5 text-muted hover:bg-neutral-100 hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary dark:hover:bg-neutral-800"
						aria-label="Arquivar"
						(click)="onArchive.emit()"
					>
						<svg
							class="size-4"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							aria-hidden="true"
						>
							<rect width="20" height="5" x="2" y="3" rx="1" />
							<path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4" />
						</svg>
					</button>
				</div>
			}
		</li>
	`,
})
export class MessageComponent {
	readonly type = input<MessageType>("direct");
	readonly size = input<MessageSize>("default");
	readonly state = input<MessageState>("unread");
	readonly sender = input<string>("Ana Souza");
	readonly role = input<string>("Mentor(a)");
	readonly preview = input<string>("Feedback from the mock interview");
	readonly timestamp = input<string>("14:32");
	readonly datetime = input<string>("2026-10-14T14:32");
	readonly attachment = input<boolean>(false);
	readonly attachmentName = input<string>("interview-feedback.pdf");
	readonly actions = input<"none" | "hover">("none");
	readonly grouping = input<"none" | "header">("none");
	readonly groupingLabel = input<string>("Hoje");

	readonly onOpen = output<void>();
	readonly onReply = output<void>();
	readonly onArchive = output<void>();

	readonly initials = computed(() => {
		const parts = this.sender().trim().split(/\s+/).filter(Boolean);
		return parts
			.slice(0, 2)
			.map((part) => part[0]?.toUpperCase() ?? "")
			.join("");
	});

	readonly rowLabel = computed(() => {
		const unread = this.state() === "unread" ? " — mensagem não lida" : "";
		return `${this.sender()}${unread} — ${this.preview()}`;
	});

	readonly rowClasses = computed(() => {
		const density =
			this.size() === "sm" ? "px-3 py-2" : "px-4 py-3";
		const background =
			this.type() === "system"
				? "bg-info/5 hover:bg-info/10"
				: this.state() === "selected"
					? "bg-neutral-100 ring-1 ring-inset ring-primary hover:bg-neutral-100 dark:bg-neutral-800"
					: "bg-surface hover:bg-neutral-100 dark:hover:bg-neutral-800";
		return [
			density,
			background,
			"rounded-md",
		].join(" ");
	});
}
