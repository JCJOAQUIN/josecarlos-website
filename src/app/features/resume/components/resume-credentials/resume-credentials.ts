import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import {
  ResumeCertificationItem,
  ResumeEducationItem,
  ResumeSkillGroup,
} from '../../models/resume.model';

@Component({
  selector: 'app-resume-credentials',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      aria-labelledby="resume-credentials-heading"
      class="border-t border-nova-border bg-nova-surface py-14 sm:py-16"
    >
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <!-- Habilidades técnicas -->
        <div>
          <p class="font-display text-xs font-semibold tracking-[0.14em] uppercase text-nova-primary">
            Competencias técnicas
          </p>
          <h2
            id="resume-credentials-heading"
            class="mt-2 font-display text-2xl font-bold tracking-tight text-nova-title sm:text-3xl"
          >
            Stack y herramientas principales
          </h2>

          <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            @for (group of skillGroups(); track group.id) {
              <article class="rounded-2xl border border-nova-border bg-nova-card p-6">
                <h3 class="font-display text-lg font-bold text-nova-title">
                  {{ group.category }}
                </h3>
                <div class="mt-4 flex flex-wrap gap-2">
                  @for (skill of group.skills; track skill) {
                    <span
                      class="rounded-md border border-nova-border bg-nova-surface px-2.5 py-1 font-sans text-xs font-medium text-nova-text"
                    >
                      {{ skill }}
                    </span>
                  }
                </div>
              </article>
            }
          </div>
        </div>

        <!-- Formación académica y certificaciones -->
        <div class="mt-14 grid grid-cols-1 gap-8 border-t border-nova-border pt-12 lg:grid-cols-2">
          <!-- Educación -->
          <div>
            <p class="font-display text-xs font-semibold tracking-[0.14em] uppercase text-nova-primary">
              Formación académica
            </p>
            <h2 class="mt-2 font-display text-2xl font-bold tracking-tight text-nova-title">
              Educación
            </h2>

            <div class="mt-6 space-y-4">
              @for (item of education(); track item.id) {
                <article class="rounded-2xl border border-nova-border bg-nova-card p-6">
                  <div class="flex flex-wrap items-start justify-between gap-2">
                    <h3 class="font-display text-lg font-bold text-nova-title">
                      {{ item.degree }}
                    </h3>
                    <span
                      class="rounded-md bg-nova-surface px-2.5 py-1 font-sans text-xs font-medium text-nova-primary"
                    >
                      {{ item.period }}
                    </span>
                  </div>
                  <p class="mt-1 font-sans text-sm font-medium text-nova-secondary">
                    {{ item.institution }}
                  </p>
                  @if (item.details) {
                    <p class="mt-3 font-sans text-sm leading-relaxed text-nova-text">
                      {{ item.details }}
                    </p>
                  }
                </article>
              }
            </div>
          </div>

          <!-- Certificaciones -->
          <div>
            <p class="font-display text-xs font-semibold tracking-[0.14em] uppercase text-nova-primary">
              Credenciales
            </p>
            <h2 class="mt-2 font-display text-2xl font-bold tracking-tight text-nova-title">
              Certificaciones
            </h2>

            <div class="mt-6 space-y-4">
              @for (cert of certifications(); track cert.id) {
                <article class="rounded-2xl border border-nova-border bg-nova-card p-6">
                  <h3 class="font-display text-lg font-bold text-nova-title">
                    {{ cert.title }}
                  </h3>
                  <p class="mt-1 font-sans text-sm font-semibold text-nova-primary">
                    {{ cert.issuer }}
                  </p>
                  @if (cert.detail) {
                    <p class="mt-3 font-sans text-sm leading-relaxed text-nova-text">
                      {{ cert.detail }}
                    </p>
                  }
                </article>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ResumeCredentialsComponent {
  readonly skillGroups = input.required<ResumeSkillGroup[]>();
  readonly education = input.required<ResumeEducationItem[]>();
  readonly certifications = input.required<ResumeCertificationItem[]>();
}