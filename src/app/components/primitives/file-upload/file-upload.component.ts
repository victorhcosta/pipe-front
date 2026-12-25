import {
	Component,
	ElementRef,
	computed,
	input,
	linkedSignal,
	output,
	signal,
	viewChild,
} from "@angular/core";

export type FileUploadVariant = "dropzone" | "compact";
export type FileUploadSize = "sm" | "default" | "lg";
export type FileRejectReason = "type" | "size" | "count";

export interface FileUploadRejection {
	file: File;
	reason: FileRejectReason;
	message: string;
}

let nextFileUploadId = 0;

@Component({
	selector: "app-file-upload",
	host: { class: "block" },
	template: `
		<div
			class="flex w-full flex-col gap-2"
			[attr.aria-busy]="uploading() ? 'true' : null"
		>
			@if (label()) {
				<label
					[for]="inputId"
					class="text-sm font-semibold text-foreground"
				>
					{{ label() }}
				</label>
			}

			<input
				#fileInput
				type="file"
				class="sr-only"
				[id]="inputId"
				[name]="name() || null"
				[accept]="accept() || null"
				[multiple]="multiple()"
				[required]="required()"
				[disabled]="disabled()"
				[attr.aria-label]="label() ? null : 'Selecionar arquivos'"
				[attr.aria-describedby]="describedBy()"
				[attr.aria-invalid]="error() ? 'true' : null"
				(change)="handleInputChange($event)"
			/>

			@if (variant() === "compact") {
				<div
					[class]="compactWrapperClasses()"
					(dragover)="handleDragOver($event)"
					(dragleave)="handleDragLeave()"
					(drop)="handleDrop($event)"
				>
					<button
						type="button"
						[class]="compactClasses()"
						[disabled]="disabled()"
						[attr.aria-describedby]="description() ? descriptionId : null"
						(click)="openPicker()"
					>
						<svg
							class="size-4 shrink-0 text-neutral-400"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="1.8"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<path d="M12 16V4" />
							<path d="m7 9 5-5 5 5" />
							<path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
						</svg>
						<span class="truncate">{{ selectedLabel() }}</span>
					</button>
				</div>
			} @else {
				<button
					type="button"
					[class]="dropzoneClasses()"
					[disabled]="disabled()"
					[attr.aria-describedby]="description() ? descriptionId : null"
					(click)="openPicker()"
					(dragover)="handleDragOver($event)"
					(dragleave)="handleDragLeave()"
					(drop)="handleDrop($event)"
				>
					<svg
						[class]="iconClasses()"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.8"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<path d="M12 16V4" />
						<path d="m7 9 5-5 5 5" />
						<path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
					</svg>
					<span [class]="titleClasses()">
						{{ label() || "Arraste arquivos aqui ou clique para selecionar" }}
					</span>
					@if (description()) {
						<span class="max-w-md text-xs text-muted">{{ description() }}</span>
					}
				</button>
			}

			@if (variant() === "compact" && description()) {
				<p [id]="descriptionId" class="text-xs text-muted">
					{{ description() }}
				</p>
			}

			@if (error()) {
				<p
					[id]="errorId"
					role="alert"
					class="flex items-center gap-1.5 text-xs font-medium text-danger-text"
				>
					<svg
						class="size-4 shrink-0"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.8"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<circle cx="12" cy="12" r="9" />
						<path d="M12 8v4" />
						<path d="M12 16h.01" />
					</svg>
					{{ error() }}
				</p>
			}

			<div aria-live="polite" class="sr-only">{{ announcement() }}</div>

			@if (selectedFiles().length || rejections().length) {
				<ul class="flex flex-col gap-2">
					@for (file of selectedFiles(); track file) {
						<li
							class="flex animate-[file-row-in_200ms_ease-out] flex-col gap-2 rounded-lg border border-border bg-surface p-3"
						>
							<div class="flex items-center gap-3">
								<svg
									class="size-4 shrink-0 text-neutral-400"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="1.8"
									stroke-linecap="round"
									stroke-linejoin="round"
									aria-hidden="true"
								>
									<path d="M14 3v5h5" />
									<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
								</svg>
								<div class="min-w-0 flex-1">
									<p class="truncate text-sm font-medium text-foreground">
										{{ file.name }}
									</p>
									<p class="text-xs text-muted">{{ formatSize(file.size) }}</p>
								</div>
								<button
									type="button"
									class="rounded p-1 text-neutral-400 transition-colors duration-100 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
									[attr.aria-label]="'Remover ' + file.name"
									[disabled]="disabled()"
									(click)="removeFile(file)"
								>
									<svg
										class="size-4"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										stroke-width="1.8"
										stroke-linecap="round"
										stroke-linejoin="round"
										aria-hidden="true"
									>
										<path d="M18 6 6 18" />
										<path d="m6 6 12 12" />
									</svg>
								</button>
							</div>

							@if (uploading()) {
								<div class="flex items-center gap-2">
									<div
										class="h-1.5 flex-1 overflow-hidden rounded-full bg-neutral-200"
										role="progressbar"
										aria-valuemin="0"
										aria-valuemax="100"
										aria-valuenow="60"
										aria-valuetext="60%"
										[attr.aria-label]="'Enviando ' + file.name"
									>
										<div
											class="h-full w-[60%] rounded-full bg-primary transition-[width] duration-150"
										></div>
									</div>
									<span class="text-xs text-muted">60%</span>
								</div>
							}
						</li>
					}

					@for (rejection of rejections(); track rejection) {
						<li
							class="flex animate-[file-row-in_200ms_ease-out] items-center gap-3 rounded-lg border border-danger/40 bg-red-50 p-3"
						>
							<svg
								class="size-4 shrink-0 text-danger-text"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="1.8"
								stroke-linecap="round"
								stroke-linejoin="round"
								aria-hidden="true"
							>
								<circle cx="12" cy="12" r="9" />
								<path d="M12 8v4" />
								<path d="M12 16h.01" />
							</svg>
							<div class="min-w-0 flex-1">
								<p class="truncate text-sm font-medium text-foreground">
									{{ rejection.file.name }}
								</p>
								<p class="text-xs text-danger-text">{{ rejection.message }}</p>
							</div>
							<button
								type="button"
								class="rounded px-2 py-1 text-xs font-semibold text-danger-text transition-colors duration-100 hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
								[attr.aria-label]="'Tentar novamente ' + rejection.file.name"
								(click)="retryRejection(rejection)"
							>
								Tentar novamente
							</button>
							<button
								type="button"
								class="rounded p-1 text-neutral-400 transition-colors duration-100 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
								[attr.aria-label]="'Descartar ' + rejection.file.name"
								(click)="removeRejection(rejection)"
							>
								<svg
									class="size-4"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="1.8"
									stroke-linecap="round"
									stroke-linejoin="round"
									aria-hidden="true"
								>
									<path d="M18 6 6 18" />
									<path d="m6 6 12 12" />
								</svg>
							</button>
						</li>
					}
				</ul>
			}
		</div>
	`,
	styles: [
		`
			@keyframes file-row-in {
				from {
					opacity: 0;
					transform: translateY(4px);
				}
				to {
					opacity: 1;
					transform: translateY(0);
				}
			}
			@media (prefers-reduced-motion: reduce) {
				li {
					animation: none;
				}
			}
		`,
	],
})
export class FileUploadComponent {
	readonly variant = input<FileUploadVariant>("dropzone");
	readonly size = input<FileUploadSize>("default");
	readonly accept = input<string>("");
	readonly multiple = input<boolean>(false);
	readonly maxSize = input<number | null>(null);
	readonly maxFiles = input<number | null>(null);
	readonly value = input<File[]>([]);
	readonly defaultValue = input<File[]>([]);
	readonly label = input<string>("");
	readonly description = input<string>("");
	readonly error = input<string>("");
	readonly name = input<string>("");
	readonly required = input<boolean>(false);
	readonly disabled = input<boolean>(false);
	readonly uploading = input<boolean>(false);

	readonly onFilesChange = output<File[]>();
	readonly onReject = output<FileUploadRejection>();

	private readonly uid = ++nextFileUploadId;
	readonly inputId = `app-file-upload-${this.uid}`;
	readonly descriptionId = `${this.inputId}-description`;
	readonly errorId = `${this.inputId}-error`;

	readonly fileInput =
		viewChild<ElementRef<HTMLInputElement>>("fileInput");

	readonly isDragover = signal(false);
	readonly announcement = signal("");
	readonly rejections = signal<FileUploadRejection[]>([]);

	readonly selectedFiles = linkedSignal<File[], File[]>({
		source: () =>
			this.value().length > 0 ? this.value() : this.defaultValue(),
		computation: (files) => [...files],
	});

	readonly describedBy = computed(() => {
		const ids: string[] = [];
		if (this.description()) ids.push(this.descriptionId);
		if (this.error()) ids.push(this.errorId);
		return ids.length ? ids.join(" ") : null;
	});

	readonly selectedLabel = computed(() => {
		const files = this.selectedFiles();
		if (!files.length) return "Selecionar arquivo";
		if (files.length === 1) return files[0].name;
		return `${files[0].name} +${files.length - 1}`;
	});

	readonly dropzoneClasses = computed(() => {
		const heightClasses: Record<FileUploadSize, string> = {
			sm: "h-[108px]",
			default: "h-[148px]",
			lg: "h-[188px]",
		};
		const stateClasses = this.disabled()
			? "cursor-not-allowed border-border bg-disabled-surface text-muted opacity-60"
			: this.error()
				? "border-danger bg-surface text-foreground hover:bg-neutral-50"
				: this.isDragover()
					? "border-primary bg-emerald-50 text-foreground"
					: "border-border bg-surface text-foreground hover:bg-neutral-50";

		return [
			"flex w-full flex-col items-center justify-center gap-2 rounded-lg border px-4 text-center transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
			heightClasses[this.size()],
			stateClasses,
		].join(" ");
	});

	readonly compactWrapperClasses = computed(() => {
		return [
			"rounded-md border transition-colors duration-150",
			this.disabled()
				? "border-border bg-disabled-surface opacity-60"
				: this.error()
					? "border-danger bg-surface"
					: this.isDragover()
						? "border-primary bg-emerald-50"
						: "border-border bg-surface",
		].join(" ");
	});

	readonly compactClasses = computed(() => {
		const sizeClasses: Record<FileUploadSize, string> = {
			sm: "px-2.5 py-1.5 text-[13px]",
			default: "px-3 py-2 text-sm",
			lg: "px-4 py-2.5 text-base",
		};
		const state = this.disabled()
			? "cursor-not-allowed text-muted"
			: "cursor-pointer text-foreground transition-colors duration-150";

		return [
			"flex w-full items-center gap-2 rounded-md bg-transparent text-left font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
			sizeClasses[this.size()],
			state,
		].join(" ");
	});

	readonly iconClasses = computed(() => {
		const sizeClasses: Record<FileUploadSize, string> = {
			sm: "size-6",
			default: "size-7",
			lg: "size-8",
		};
		return [
			sizeClasses[this.size()],
			this.disabled() ? "text-neutral-400 opacity-60" : "text-neutral-400",
		].join(" ");
	});

	readonly titleClasses = computed(() => {
		const sizeClasses: Record<FileUploadSize, string> = {
			sm: "text-[13px]",
			default: "text-sm",
			lg: "text-base",
		};
		return `${sizeClasses[this.size()]} font-medium`;
	});

	openPicker(): void {
		if (this.disabled()) return;
		this.fileInput()?.nativeElement.click();
	}

	handleInputChange(event: Event): void {
		const inputEl = event.target as HTMLInputElement;
		this.addFiles(inputEl.files);
		inputEl.value = "";
	}

	handleDragOver(event: DragEvent): void {
		event.preventDefault();
		if (this.disabled()) return;
		this.isDragover.set(true);
	}

	handleDragLeave(): void {
		this.isDragover.set(false);
	}

	handleDrop(event: DragEvent): void {
		event.preventDefault();
		this.isDragover.set(false);
		if (this.disabled()) return;
		this.addFiles(event.dataTransfer?.files ?? null);
	}

	addFiles(list: FileList | File[] | null | undefined): void {
		if (!list || this.disabled()) return;
		const incoming = Array.from(list);
		if (!incoming.length) return;

		const chosen = this.multiple() ? incoming : incoming.slice(0, 1);
		const accepted: File[] = [];

		for (const file of chosen) {
			const reason = this.validateFile(file);
			if (reason) {
				this.rejectFile(file, reason);
				continue;
			}

			const projectedCount = this.multiple()
				? this.selectedFiles().length + accepted.length
				: accepted.length;
			if (this.maxFiles() !== null && projectedCount >= this.maxFiles()!) {
				this.rejectFile(file, "count");
				continue;
			}

			accepted.push(file);
		}

		if (accepted.length) {
			const next = this.multiple()
				? [...this.selectedFiles(), ...accepted]
				: accepted;
			this.updateFiles(next);
			this.announcement.set(`${accepted.length} arquivo(s) adicionado(s)`);
		}
	}

	removeFile(file: File): void {
		const next = this.selectedFiles().filter((item) => item !== file);
		this.updateFiles(next);
		this.announcement.set(`${file.name} removido`);
	}

	retryRejection(rejection: FileUploadRejection): void {
		this.removeRejection(rejection);
		this.addFiles([rejection.file]);
	}

	removeRejection(rejection: FileUploadRejection): void {
		this.rejections.update((items) =>
			items.filter((item) => item !== rejection),
		);
	}

	formatSize(bytes: number): string {
		if (bytes < 1024) return `${bytes} B`;
		if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
		return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
	}

	private updateFiles(files: File[]): void {
		this.selectedFiles.set(files);
		this.onFilesChange.emit([...files]);
	}

	private validateFile(file: File): FileRejectReason | null {
		if (!this.matchesAccept(file)) return "type";
		if (this.maxSize() !== null && file.size > this.maxSize()!) return "size";
		return null;
	}

	private matchesAccept(file: File): boolean {
		const accept = this.accept().trim();
		if (!accept) return true;

		return accept
			.split(",")
			.map((token) => token.trim().toLowerCase())
			.filter(Boolean)
			.some((token) => {
				if (token.startsWith(".")) {
					return file.name.toLowerCase().endsWith(token);
				}
				if (token.endsWith("/*")) {
					return file.type.toLowerCase().startsWith(token.slice(0, -1));
				}
				return file.type.toLowerCase() === token;
			});
	}

	private rejectFile(file: File, reason: FileRejectReason): void {
		const message = this.rejectionMessage(file, reason);
		const rejection: FileUploadRejection = { file, reason, message };
		this.rejections.update((items) => [...items, rejection]);
		this.onReject.emit(rejection);
		this.announcement.set(`${file.name} rejeitado: ${message}`);
	}

	private rejectionMessage(file: File, reason: FileRejectReason): string {
		switch (reason) {
			case "type":
				return `Tipo de arquivo não aceito para ${file.name}`;
			case "size":
				return `Arquivo maior que ${this.formatSize(this.maxSize() ?? 0)}`;
			case "count":
				return `Limite de ${this.maxFiles() ?? 0} arquivo(s) atingido`;
		}
	}
}
