import { Component, computed, input, linkedSignal, output } from "@angular/core";

export type AvatarType = "image" | "initials" | "icon";
export type AvatarSize = "xs" | "sm" | "default" | "lg" | "xl";
export type AvatarShape = "circle" | "rounded";
export type AvatarStatus = "online" | "offline" | "busy" | "away" | "none";

const STATUS_LABELS: Record<Exclude<AvatarStatus, "none">, string> = {
	online: "Online",
	offline: "Offline",
	busy: "Ocupado",
	away: "Ausente",
};

@Component({
	selector: "app-avatar",
	host: { class: "inline-flex" },
	template: `
		<span
			[class]="containerClasses()"
			[attr.role]="effectiveType() === 'image' ? null : 'img'"
			[attr.aria-label]="
				effectiveType() === 'image' ? null : accessibleLabel() || null
			"
		>
			@if (effectiveType() === "image") {
				<img
					[src]="src()"
					[alt]="alt() || name()"
					class="size-full object-cover"
					(error)="handleImageError()"
				/>
			} @else if (effectiveType() === "initials") {
				<span
					[class]="initialsClasses()"
					aria-hidden="true"
				>
					{{ initialsText() }}
				</span>
			} @else {
				<svg
					[class]="iconClasses()"
					viewBox="0 0 24 24"
					fill="currentColor"
					aria-hidden="true"
				>
					<circle cx="12" cy="8" r="4" />
					<path d="M4 21a8 8 0 0 1 16 0z" />
				</svg>
			}

			@if (status() !== "none") {
				<span
					[class]="statusClasses()"
					aria-hidden="true"
					[attr.data-status]="status()"
				></span>
			}
		</span>
	`,
})
export class AvatarComponent {
	readonly type = input<AvatarType>("initials");
	readonly size = input<AvatarSize>("default");
	readonly shape = input<AvatarShape>("circle");
	readonly src = input<string>("");
	readonly alt = input<string>("");
	readonly name = input<string>("");
	readonly initials = input<string>("");
	readonly fallback = input<AvatarType>("initials");
	readonly status = input<AvatarStatus>("none");
	readonly statusLabel = input<string>("");

	readonly onError = output<void>();

	readonly failed = linkedSignal<string, boolean>({
		source: () => this.src(),
		computation: () => false,
	});

	readonly effectiveType = computed<AvatarType>(() => {
		if (this.type() === "image") {
			if (this.src() && !this.failed()) return "image";
			return this.fallback();
		}
		return this.type();
	});

	readonly initialsText = computed(() => {
		if (this.initials().trim()) {
			return this.initials().trim().slice(0, 2).toUpperCase();
		}
		const words = this.name()
			.trim()
			.split(/\s+/)
			.filter(Boolean);
		if (!words.length) return "?";
		if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
		return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
	});

	readonly accessibleLabel = computed(() => {
		const parts: string[] = [];
		if (this.name()) parts.push(this.name());
		if (this.status() !== "none") {
			const label =
				this.statusLabel() ||
				STATUS_LABELS[this.status() as Exclude<AvatarStatus, "none">];
			if (label) parts.push(label);
		}
		return parts.join(", ");
	});

	readonly containerClasses = computed(() => {
		const sizeClasses: Record<AvatarSize, string> = {
			xs: "size-6",
			sm: "size-8",
			default: "size-10",
			lg: "size-12",
			xl: "size-16",
		};
		const shapeClasses: Record<AvatarShape, string> = {
			circle: "rounded-full",
			rounded: "rounded-lg",
		};

		return [
			"relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-neutral-200 text-neutral-700 transition-all duration-150 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100",
			sizeClasses[this.size()],
			shapeClasses[this.shape()],
		].join(" ");
	});

	readonly initialsClasses = computed(() => {
		const sizeClasses: Record<AvatarSize, string> = {
			xs: "text-[10px]",
			sm: "text-xs",
			default: "text-sm",
			lg: "text-base",
			xl: "text-[22px]",
		};
		return `${sizeClasses[this.size()]} font-semibold leading-none`;
	});

	readonly iconClasses = computed(() => {
		const sizeClasses: Record<AvatarSize, string> = {
			xs: "size-3.5",
			sm: "size-4",
			default: "size-5",
			lg: "size-6",
			xl: "size-8",
		};
		return `${sizeClasses[this.size()]} text-neutral-500`;
	});

	readonly statusClasses = computed(() => {
		const colorClasses: Record<Exclude<AvatarStatus, "none">, string> = {
			online: "bg-success",
			offline: "bg-neutral-400",
			busy: "bg-danger",
			away: "bg-warning",
		};
		const current = this.status();
		const color =
			current === "none" ? "bg-neutral-400" : colorClasses[current];
		return [
			"absolute bottom-0 right-0 size-2.5 rounded-full ring-2 ring-background transition-colors duration-150",
			color,
		].join(" ");
	});

	handleImageError(): void {
		this.failed.set(true);
		this.onError.emit();
	}
}
