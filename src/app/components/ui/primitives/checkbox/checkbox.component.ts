import { Component, computed, input, output } from "@angular/core";
import { MatCheckbox, type MatCheckboxChange } from "@angular/material/checkbox";

export type CheckboxSize = "sm" | "default" | "lg";
export type CheckboxVariant = "default" | "described" | "card";

let nextCheckboxId = 0;

@Component({
	selector: "app-checkbox",
	imports: [MatCheckbox],
	template: `
		<div [class]="wrapperClasses()">
			<mat-checkbox
				[checked]="checked()"
				[indeterminate]="indeterminate()"
				[disabled]="disabled()"
				[required]="required()"
				[name]="name()"
				[value]="value()"
				[class]="labelClasses()"
				[attr.aria-invalid]="error() ? true : null"
				[attr.aria-describedby]="describedBy()"
				(change)="handleChange($event)"
			>
				<span class="font-medium">{{ label() }}</span>
				@if (variant() !== "default" && description()) {
					<span class="block text-sm font-normal text-muted">{{ description() }}</span>
				}
			</mat-checkbox>
			@if (error()) {
				<p [id]="errorId" class="mt-1.5 flex items-center gap-1 text-sm text-danger-text">
					<svg
						class="size-4 shrink-0"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						aria-hidden="true"
					>
						<circle cx="12" cy="12" r="10" />
						<line x1="12" y1="8" x2="12" y2="12" />
						<line x1="12" y1="16" x2="12.01" y2="16" />
					</svg>
					{{ error() }}
				</p>
			}
		</div>
	`,
})
export class CheckboxComponent {
	readonly checked = input<boolean>(false);
	readonly indeterminate = input<boolean>(false);
	readonly size = input<CheckboxSize>("default");
	readonly variant = input<CheckboxVariant>("default");
	readonly label = input<string>("");
	readonly description = input<string>("");
	readonly error = input<string>("");
	readonly name = input<string>("");
	readonly value = input<string>("on");
	readonly required = input<boolean>(false);
	readonly disabled = input<boolean>(false);
	readonly onCheckedChange = output<boolean>();

	readonly errorId = `checkbox-error-${nextCheckboxId++}`;
	readonly descriptionId = `checkbox-description-${nextCheckboxId++}`;

	readonly describedBy = computed(() => {
		const ids: string[] = [];
		if (this.variant() !== "default" && this.description()) {
			ids.push(this.descriptionId);
		}
		if (this.error()) {
			ids.push(this.errorId);
		}
		return ids.length > 0 ? ids.join(" ") : null;
	});

	readonly wrapperClasses = computed(() => {
		const base = this.variant() === "card" ? "rounded-md border p-3 transition-all duration-150 hover:border-primary/50 motion-reduce:transition-none" : "";
		const border = this.error()
			? "border-danger"
			: this.variant() === "card"
				? "border-border bg-surface"
				: "";
		return [base, border].filter(Boolean).join(" ");
	});

	readonly labelClasses = computed(() => {
		const sizes: Record<CheckboxSize, string> = {
			sm: "text-[13px]",
			default: "text-sm",
			lg: "text-base",
		};
		return sizes[this.size()];
	});

	handleChange(event: MatCheckboxChange): void {
		this.onCheckedChange.emit(event.checked);
	}
}
