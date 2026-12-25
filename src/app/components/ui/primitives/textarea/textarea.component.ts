import { Component, computed, input, output } from "@angular/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";

export type TextareaSize = "sm" | "default" | "lg" | "full";

@Component({
	selector: "app-textarea",
	imports: [MatFormFieldModule, MatInputModule],
	template: `
		<mat-form-field [class]="sizeClasses() + ' transition-all duration-150 motion-reduce:transition-none'" [class.w-full]="size() === 'full'">
			@if (label()) { <mat-label>{{ label() }}</mat-label> }
			<textarea
				matInput
				[rows]="rows()"
				[value]="resolvedValue()"
				[placeholder]="placeholder()"
				[attr.maxlength]="maxLength() ?? null"
				[disabled]="disabled()"
				[readOnly]="readonly()"
				[required]="required()"
				[name]="name()"
				[style.resize]="autoResize() ? 'none' : resize()"
				[attr.aria-invalid]="error() ? 'true' : null"
				[attr.aria-busy]="loading() || null"
				(input)="handleInput($event)"
				(blur)="handleBlur($event)"
			></textarea>
		</mat-form-field>
		@if (error()) {
			<p class="mt-1.5 flex items-center gap-1 text-sm text-danger-text" role="alert">{{ error() }}</p>
		} @else if (description()) {
			<p class="mt-1.5 text-sm text-muted">{{ description() }}</p>
		}
	`,
})
export class TextareaComponent {
	readonly rows = input<number>(3);
	readonly resize = input<"none" | "vertical" | "horizontal" | "both">("vertical");
	readonly autoResize = input<boolean>(false);
	readonly maxLength = input<number | null>(null);
	readonly size = input<TextareaSize>("default");
	readonly value = input<string | null>(null);
	readonly defaultValue = input<string>("");
	readonly placeholder = input<string>("");
	readonly label = input<string>("");
	readonly description = input<string>("");
	readonly error = input<string>("");
	readonly name = input<string>("");
	readonly disabled = input<boolean>(false);
	readonly readonly = input<boolean>(false);
	readonly required = input<boolean>(false);
	readonly loading = input<boolean>(false);
	readonly onChange = output<string>();

	readonly resolvedValue = computed(() => this.value() ?? this.defaultValue());
	readonly sizeClasses = computed(() => {
		const sizes: Record<TextareaSize, string> = { sm: "text-sm", default: "text-base", lg: "text-lg", full: "w-full text-base" };
		return sizes[this.size()];
	});

	handleInput(event: Event): void {
		const target = event.target as HTMLTextAreaElement;
		this.onChange.emit(target.value);
	}

	handleBlur(event: FocusEvent): void {
		const target = event.target as HTMLTextAreaElement;
		if (target.value !== this.resolvedValue()) this.onChange.emit(target.value);
	}
}
