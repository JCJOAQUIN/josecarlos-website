import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ResumeHeroContent } from '../../models/resume.model';

@Component({
  selector: 'app-resume-hero',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      aria-labelledby="resume-hero-heading"
      class="border-b border-nova-border bg-nova-surface py-14 sm:py-16"
    >
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p
          class="font-display text-xs font-semibold tracking-[0.14em] uppercase text-nova-primary"
        >
          {{ content().eyebrow }}
        </p>

        <h1
          id="resume-hero-heading"
          class="mt-3 font-display text-3xl font-bold tracking-tight text-nova-title sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]"
        >
          {{ content().name }}
        </h1>

        <p class="mt-2 font-display text-lg font-semibold text-nova-primary sm:text-xl">
          {{ content().roleTitle }}
        </p>

        <p class="mt-1.5 font-sans text-sm text-nova-secondary">
          {{ content().location }}
        </p>

        <p class="mt-5 max-w-3xl font-sans text-base leading-relaxed text-nova-text">
          {{ content().summary }}
        </p>

        <!-- Acciones principales del CV -->
        <div class="mt-7 flex flex-wrap items-center gap-3.5">
          <a
            [href]="content().cvAction.href"
            [attr.download]="content().cvAction.download ? (content().cvAction.fileName ?? '') : null"
            rel="noopener noreferrer"
            class="rounded-lg bg-nova-primary px-5 py-2.5 font-sans text-sm font-semibold text-nova-background transition-opacity hover:opacity-90"
          >
            {{ content().cvAction.label }}
          </a>

          <a
            [routerLink]="content().cvAction.secondaryRoute"
            class="rounded-lg border border-nova-border bg-nova-card px-5 py-2.5 font-sans text-sm font-semibold text-nova-title transition-colors hover:border-nova-primary"
          >
            {{ content().cvAction.secondaryLabel }}
          </a>
        </div>

        <!-- Highlights -->
        <dl class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          @for (item of content().highlights; track item.label) {
            <div class="rounded-xl border border-nova-border bg-nova-card px-5 py-4">
              <dt class="font-sans text-xs font-medium tracking-wide uppercase text-nova-secondary">
                {{ item.label }}
              </dt>
              <dd class="mt-1 font-display text-2xl font-bold text-nova-title">
                {{ item.value }}
              </dd>
            </div>
          }
        </dl>
      </div>
    </section>
  `,
})
export class ResumeHeroComponent {
  readonly content = input.required<ResumeHeroContent>();
}