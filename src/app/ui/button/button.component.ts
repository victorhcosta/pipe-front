import { Component, computed, Input, Output, EventEmitter } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-demo-button',
  standalone: true,
  imports: [LucideAngularModule],
  template: `
    <button
      type="button"
      [disabled]="disabled"
      [attr.aria-disabled]="disabled"
      [class]="classes()"
      (click)="onClick()"
    >
      @if (icon) {
        <lucide-angular
          [name]="icon"
          [size]="iconSize()"
          [color]="iconColor()"
          class="button-icon"
        />
      }
      <span class="button-label">{{ label }}</span>
    </button>
  `,
  styles: [
    `
      :host {
        display: inline-block;
      }
      button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        border-radius: 0.375rem;
        border-width: 1px;
        padding: 0.5rem 1rem;
        font-size: 0.875rem;
        font-weight: 500;
        line-height: 1.25rem;
        transition: all 0.2s;
        cursor: pointer;
        font-family: inherit;
      }
      button:disabled,
      button[aria-disabled='true'] {
        opacity: 0.5;
        cursor: not-allowed;
      }
      button:focus-visible {
        outline: 2px solid var(--ring);
        outline-offset: 2px;
      }
      .button-icon {
        width: 1.25rem;
        height: 1.25rem;
        flex-shrink: 0;
      }
      .button-label {
        line-height: 1;
      }
    `,
  ],
  host: {
    class: 'demo-button',
  },
})
export class DemoButton {
  @Input() label = '';
  @Input() variant: 'primary' | 'accent' | 'outline' = 'primary';
  @Input() disabled = false;
  @Input() icon: string | null = null;
  @Output() click = new EventEmitter<void>();

  readonly iconSize = computed(() => (this.disabled ? 16 : 20));
  readonly iconColor = computed(() => (this.disabled ? 'currentColor' : 'currentColor'));

  readonly classes = computed(() => {
    const base =
      'rounded-md border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
    const variants: Record<string, string> = {
      primary: 'bg-primary text-primary-foreground border-primary hover:bg-primary-hover',
      accent: 'bg-accent text-accent-foreground border-accent hover:bg-accent-hover',
      outline: 'border-border-strong bg-surface text-foreground hover:bg-surface-hover',
    };
    return `${base} ${variants[this.variant] ?? variants['outline']}`;
  });

  onClick(): void {
    if (!this.disabled) {
      this.click.emit();
    }
  }
}
