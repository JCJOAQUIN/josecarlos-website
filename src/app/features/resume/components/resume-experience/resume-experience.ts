import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ResumeExperienceItem } from '../../models/resume.model';

@Component({
  selector: 'app-resume-experience',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section aria-labelledby="resume-experience-heading">
      <div>
        <p class="font-display text-xs font-semibold tracking-[0.14em] uppercase text-nova-primary">
          Trayectoria profesional
        </p>
        <h2
          id="resume-experience-heading"
          class="mt-2 font-display text-2xl font-bold tracking-tight text-nova-title sm:text-3xl"
        >
          Experiencia y aportes técnicos
        </h2>
        <p class="mt-2 max-w-2xl font-sans text-sm leading-relaxed text-nova-text sm:text-base">
          Roles y proyectos en ingeniería de software, pipelines de datos, modernización de sistemas y
          desarrollo Full Stack.
        </p>
      </div>

      <div class="mt-8 space-y-6">
        @for (exp of experiences(); track exp.id) {
          <article
            class="rounded-2xl border border-nova-border bg-nova-card p-6 transition-colors hover:border-nova-primary/60"
          >
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 class="font-display text-xl font-bold text-nova-title">
                  {{ exp.role }}
                </h3>
                <p class="mt-1 font-sans text-sm font-semibold text-nova-primary">
                  {{ exp.organization }}
                </p>
              </div>

              <div class="flex flex-wrap items-center gap-2 text-xs">
                <span
                  class="rounded-md border border-nova-border bg-nova-surface px-2.5 py-1 font-medium text-nova-title"
                >
                  {{ exp.period }}
                </span>
                <span
                  class="rounded-md bg-nova-surface px-2.5 py-1 font-medium text-nova-secondary"
                >
                  {{ exp.locationOrMode }}
                </span>
              </div>
            </div>

            <p class="mt-3 font-sans text-sm leading-relaxed text-nova-text">
              {{ exp.summary }}
            </p>

            <ul class="mt-4 space-y-2">
              @for (item of exp.achievements; track item) {
                <li class="flex items-start gap-2.5 font-sans text-sm leading-relaxed text-nova-text">
                  <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-nova-primary"></span>
                  <span>{{ item }}</span>
                </li>
              }
            </ul>

            <div class="mt-5 flex flex-wrap gap-1.5 border-t border-nova-border pt-4">
              @for (tech of exp.stack; track tech) {
                <span class="rounded-md bg-nova-surface px-2.5 py-1 font-sans text-xs text-nova-secondary">
                  {{ tech }}
                </span>
              }
            </div>
          </article>
        }
      </div>
    </section>
  `,
})
export class ResumeExperienceComponent {
  readonly experiences = input.required<ResumeExperienceItem[]>();
}