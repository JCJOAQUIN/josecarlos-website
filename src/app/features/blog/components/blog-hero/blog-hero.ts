import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { BlogHeroContent } from '../../models/blog.model';

@Component({
  selector: 'app-blog-hero',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      aria-labelledby="blog-hero-heading"
      class="border-b border-nova-border bg-nova-surface py-14 sm:py-16"
    >
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p
          class="font-display text-xs font-semibold tracking-[0.14em] uppercase text-nova-primary"
        >
          {{ content().eyebrow }}
        </p>

        <h1
          id="blog-hero-heading"
          class="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight text-nova-title sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]"
        >
          {{ content().title }}
        </h1>

        <p class="mt-4 max-w-2xl font-sans text-base leading-relaxed text-nova-text sm:text-lg">
          {{ content().subtitle }}
        </p>

        <dl class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          @for (metric of content().metrics; track metric.label) {
            <div
              class="rounded-xl border border-nova-border bg-nova-card px-5 py-4 transition-colors"
            >
              <dt class="font-sans text-xs font-medium tracking-wide uppercase text-nova-secondary">
                {{ metric.label }}
              </dt>
              <dd class="mt-1 font-display text-2xl font-bold text-nova-title">
                {{ metric.value }}
              </dd>
            </div>
          }
        </dl>
      </div>
    </section>
  `,
})
export class BlogHeroComponent {
  readonly content = input.required<BlogHeroContent>();
}