import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ServicesCtaContent } from '../../models/services.model';

@Component({
  selector: 'app-services-cta',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      aria-labelledby="services-cta-heading"
      class="border-t border-nova-border bg-nova-background py-14 sm:py-16"
    >
      <div class="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2
          id="services-cta-heading"
          class="font-display text-2xl font-bold tracking-tight text-nova-title sm:text-3xl"
        >
          {{ content().title }}
        </h2>

        <p class="mx-auto mt-3 max-w-2xl font-sans text-base leading-relaxed text-nova-text">
          {{ content().description }}
        </p>

        <div class="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <a
            [routerLink]="content().primaryRoute"
            class="rounded-lg bg-nova-primary px-5 py-2.5 font-sans text-sm font-semibold text-nova-background transition-opacity hover:opacity-90"
          >
            {{ content().primaryLabel }}
          </a>

          <a
            [routerLink]="content().secondaryRoute"
            class="rounded-lg border border-nova-border bg-nova-card px-5 py-2.5 font-sans text-sm font-semibold text-nova-title transition-colors hover:border-nova-primary"
          >
            {{ content().secondaryLabel }}
          </a>
        </div>
      </div>
    </section>
  `,
})
export class ServicesCtaComponent {
  readonly content = input.required<ServicesCtaContent>();
}