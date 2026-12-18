import { ChangeDetectionStrategy, Component, HostListener, input, signal } from '@angular/core';
import {
  ResumeCertificationItem,
  ResumeCourseItem,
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
                  @if (cert.certificateImage || cert.credentialUrl) {
                    <div class="mt-4 border-t border-nova-border pt-4">
                      <button
                        type="button"
                        (click)="openCertificateModal(cert)"
                        class="inline-flex items-center gap-2 rounded-lg border border-nova-border bg-nova-surface px-4 py-2 font-sans text-xs font-semibold text-nova-title transition-colors hover:border-nova-primary hover:text-nova-primary"
                      >
                        Ver constancia
                      </button>
                    </div>
                  }
                </article>
              }
            </div>
          </div>
        </div>

        <!-- Cursos y constancias -->
        <div class="mt-14 border-t border-nova-border pt-12">
          <div class="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p class="font-display text-xs font-semibold tracking-[0.14em] uppercase text-nova-primary">
                Capacitación continua
              </p>
              <h2 class="mt-2 font-display text-2xl font-bold tracking-tight text-nova-title sm:text-3xl">
                Cursos y constancias
              </h2>
            </div>
          </div>

          <div class="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            @for (course of courses(); track course.id) {
              <article
                class="flex flex-col justify-between rounded-2xl border border-nova-border bg-nova-card p-6"
              >
                <div>
                  <div class="flex flex-wrap items-center gap-2 text-xs">
                    <span class="rounded-md bg-nova-surface px-2.5 py-1 font-medium text-nova-primary">
                      {{ course.yearOrPeriod }}
                    </span>
                    @if (course.hours) {
                      <span class="rounded-md bg-nova-surface px-2.5 py-1 font-medium text-nova-secondary">
                        {{ course.hours }}
                      </span>
                    }
                    @if (course.status === 'in-progress') {
                      <span
                        class="rounded-md border border-nova-primary/40 bg-nova-surface px-2.5 py-1 font-medium text-nova-primary"
                      >
                        En curso
                      </span>
                    }
                  </div>

                  <h3 class="mt-4 font-display text-lg font-bold text-nova-title">
                    {{ course.title }}
                  </h3>
                  <p class="mt-1 font-sans text-sm font-medium text-nova-secondary">
                    {{ course.issuer }}
                  </p>

                  @if (course.summary) {
                    <p class="mt-3 font-sans text-sm leading-relaxed text-nova-text">
                      {{ course.summary }}
                    </p>
                  }
                </div>

                @if (course.certificateImage || course.credentialUrl) {
                  <div class="mt-5 border-t border-nova-border pt-4">
                    <button
                      type="button"
                      (click)="openCertificateModal(course)"
                      class="inline-flex items-center gap-2 rounded-lg border border-nova-border bg-nova-surface px-4 py-2 font-sans text-xs font-semibold text-nova-title transition-colors hover:border-nova-primary hover:text-nova-primary"
                    >
                      Ver constancia
                    </button>
                  </div>
                }
              </article>
            }
          </div>
        </div>
      </div>

      <!-- Modal de constancia -->
      @if (selectedCertificate(); as item) {
        <div
          role="dialog"
          aria-modal="true"
          [attr.aria-label]="'Constancia: ' + item.title"
          class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          (click)="closeCertificateModal()"
        >
          <div
            class="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-nova-border bg-nova-card p-6 shadow-2xl"
            (click)="$event.stopPropagation()"
          >
            <div class="flex items-start justify-between gap-4 border-b border-nova-border pb-4">
              <div>
                <p class="font-display text-xs font-semibold tracking-[0.12em] uppercase text-nova-primary">
                  {{ item.issuer }}
                  @if (item.yearOrPeriod) {
                    · {{ item.yearOrPeriod }}
                  }
                </p>
                <h3 class="mt-1 font-display text-xl font-bold text-nova-title">
                  {{ item.title }}
                </h3>
                @if (item.credentialCode) {
                  <p class="mt-2 font-sans text-xs text-nova-secondary">
                    Folio / Código: <span class="font-mono text-nova-title">{{ item.credentialCode }}</span>
                  </p>
                }
              </div>

              <button
                type="button"
                aria-label="Cerrar modal de constancia"
                (click)="closeCertificateModal()"
                class="rounded-lg border border-nova-border bg-nova-surface px-3 py-1.5 font-sans text-xs font-semibold text-nova-title hover:border-nova-primary"
              >
                Cerrar
              </button>
            </div>

            <div class="mt-5">
              @if (item.certificateImage && !imageLoadError()) {
                <img
                  [src]="item.certificateImage"
                  [alt]="'Constancia de ' + item.title"
                  (error)="imageLoadError.set(true)"
                  class="max-h-[62vh] w-full rounded-xl border border-nova-border bg-nova-surface object-contain"
                />
              } @else {
                <div class="rounded-xl border border-nova-border bg-nova-surface p-6 text-center">
                  <p class="font-sans text-sm text-nova-text">
                    La vista previa de imagen no está disponible en este momento.
                  </p>
                </div>
              }

              @if (item.credentialUrl) {
                <div class="mt-5 flex justify-end">
                  <a
                    [href]="item.credentialUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="rounded-lg bg-nova-primary px-4 py-2 font-sans text-xs font-semibold text-nova-background transition-opacity hover:opacity-90"
                  >
                    Verificar credencial externa
                  </a>
                </div>
              }
            </div>
          </div>
        </div>
      }
    </section>
  `,
})
export class ResumeCredentialsComponent {
  readonly skillGroups = input.required<ResumeSkillGroup[]>();
  readonly education = input.required<ResumeEducationItem[]>();
  readonly certifications = input.required<ResumeCertificationItem[]>();
  readonly selectedCertificate = signal<CertificatePreviewItem | null>(null);
  readonly courses = input<ResumeCourseItem[]>([]);

  readonly selectedCourse = signal<ResumeCourseItem | null>(null);
  readonly imageLoadError = signal(false);

  openCertificateModal(item: CertificatePreviewItem): void {
    this.imageLoadError.set(false);
    this.selectedCertificate.set(item);
}

  closeCertificateModal(): void {
    this.selectedCertificate.set(null);
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.selectedCourse()) {
      this.closeCertificateModal();
    }
  }
}

export interface CertificatePreviewItem {
  title: string;
  issuer: string;
  yearOrPeriod?: string;
  credentialCode?: string;
  certificateImage?: string;
  credentialUrl?: string;
}