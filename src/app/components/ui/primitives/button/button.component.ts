import { NgTemplateOutlet } from "@angular/common";
import { Component, computed, input, output } from "@angular/core";
import { MatAnchor, MatButton } from "@angular/material/button";

export type ButtonVariant = "default" | "outline" | "ghost" | "link";
export type ButtonColor =
	| "primary"
	| "accent"
	| "success"
	| "warning"
	| "info"
	| "danger";
export type ButtonSize = "xs" | "sm" | "default" | "lg" | "full";

@Component({
	selector: "app-button",
	imports: [NgTemplateOutlet, MatButton, MatAnchor],
	template: `
		@if (element() === "a") {
			<a
				mat-button
				[href]="href() || null"
				[class]="buttonClasses()"
				[attr.aria-busy]="loading() || null"
				[attr.aria-disabled]="this.disabled() || this.loading() || null"
				[attr.tabindex]="this.disabled() || this.loading() ? -1 : null"
				(click)="handleClick($event)"
			>
				<ng-container *ngTemplateOutlet="content" />
			</a>
		} @else {
			<button
				mat-button
				[type]="type()"
				[disabled]="this.disabled() || this.loading()"
				[class]="buttonClasses()"
				[attr.aria-busy]="loading() || null"
				(click)="handleClick($event)"
			>
				<ng-container *ngTemplateOutlet="content" />
			</button>
		}

		<ng-template #content>
			@if (loading()) {
				<span class="inline-block size-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden="true"></span>
			} @else if (leadingIcon()) {
				<span class="inline-flex flex-shrink-0" aria-hidden="true">
					<ng-content select="[leadingIcon]" />
				</span>
			}
			<span>{{ label() }}</span>
			@if (trailingIcon()) {
				<span class="inline-flex flex-shrink-0" aria-hidden="true">
					<ng-content select="[trailingIcon]" />
				</span>
			}
		</ng-template>
	`,
})
export class ButtonComponent {
	readonly variant = input<ButtonVariant>("default");
	readonly color = input<ButtonColor>("primary");
	readonly size = input<ButtonSize>("default");
	readonly type = input<"button" | "submit" | "reset">("button");
	readonly disabled = input<boolean>(false);
	readonly loading = input<boolean>(false);
	readonly leadingIcon = input<boolean>(false);
	readonly trailingIcon = input<boolean>(false);
	readonly label = input<string>("Button");
	readonly element = input<"button" | "a">("button", { alias: "as" });
	readonly href = input<string>("");
	readonly onClick = output<void>();

	readonly buttonClasses = computed(() => {
		const variantClasses: Record<ButtonVariant, string> = {
			default: "border border-transparent text-primary-foreground",
			outline: "border bg-transparent",
			ghost: "border border-transparent bg-transparent",
			link: "border border-transparent bg-transparent underline underline-offset-4",
		};

		const colorClasses: Record<ButtonColor, string> = {
			primary:
				this.variant() === "default"
					? "bg-primary hover:bg-primary-hover active:bg-primary-active"
					: "text-primary hover:bg-emerald-50",
			accent:
				this.variant() === "default"
					? "bg-accent hover:bg-accent-hover active:bg-accent-active"
					: "text-accent hover:bg-violet-50",
			success:
				this.variant() === "default"
					? "bg-success hover:brightness-90"
					: "text-success-text hover:bg-green-50",
			warning:
				this.variant() === "default"
					? "bg-warning hover:brightness-90"
					: "text-warning-text hover:bg-amber-50",
			info:
				this.variant() === "default"
					? "bg-info hover:brightness-90"
					: "text-info-text hover:bg-sky-50",
			danger:
				this.variant() === "default"
					? "bg-danger hover:brightness-90"
					: "text-danger-text hover:bg-red-50",
		};

		const variantBorderClass =
			this.variant() === "outline"
				? {
						primary: "border-primary",
						accent: "border-accent",
						success: "border-success",
						warning: "border-warning",
						info: "border-info",
						danger: "border-danger",
					}[this.color()]
				: "";

		const sizeClasses: Record<ButtonSize, string> = {
			xs: "h-7 px-2.5 py-1 text-xs rounded-md",
			sm: "h-9 px-3.5 py-1.5 text-[13px] rounded-md",
			default: "px-4 py-2.5 text-sm rounded-md",
			lg: "h-12 px-6 py-3 text-base rounded-md",
			full: "w-full px-4 py-2.5 text-sm rounded-md",
		};

		const stateClasses =
			this.disabled() || this.loading()
				? "cursor-not-allowed opacity-60"
				: "cursor-pointer transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none motion-reduce:active:scale-100";

		return [
			"inline-flex items-center justify-center gap-2 font-semibold no-underline",
			variantClasses[this.variant()],
			colorClasses[this.color()],
			variantBorderClass,
			sizeClasses[this.size()],
			stateClasses,
		]
			.filter(Boolean)
			.join(" ");
	});

	handleClick(event: MouseEvent): void {
		if (this.disabled() || this.loading()) {
			event.preventDefault();
			return;
		}
		this.onClick.emit();
	}
}
