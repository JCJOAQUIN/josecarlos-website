import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { BlogPost } from '../../models/blog.model';

@Component({
  selector: 'app-blog-article-modal',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (post(); as currentPost) {
      <div
        class="fixed inset-0 z-50 flex items-center justify-center bg-nova-background/80 p-4 backdrop-blur-xs"
        role="dialog"
        aria-modal="true"
        [attr.aria-labelledby]="'article-modal-title-' + currentPost.id"
        (click)="onBackdropClick($event)"
      >
        <div
          class="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-nova-border bg-nova-surface p-6 shadow-xl sm:p-8"
        >
          <!-- Cabecera -->
          <div class="flex items-start justify-between gap-4 border-b border-nova-border pb-5">
            <div>
              <div class="flex flex-wrap items-center gap-2 text-xs">
                <span
                  class="rounded-md border border-nova-border bg-nova-card px-2.5 py-1 font-medium text-nova-primary"
                >
                  {{ currentPost.categoryLabel }}
                </span>
                <span class="font-sans text-nova-secondary">
                  {{ currentPost.publishedAt }} · {{ currentPost.readingTimeMinutes }} min de lectura
                </span>
              </div>

              <h2
                [id]="'article-modal-title-' + currentPost.id"
                class="mt-3 font-display text-2xl font-bold tracking-tight text-nova-title sm:text-3xl"
              >
                {{ currentPost.title }}
              </h2>

              <p class="mt-2 font-sans text-sm text-nova-secondary sm:text-base">
                {{ currentPost.subtitle }}
              </p>
            </div>

            <button
              type="button"
              (click)="closeModal.emit()"
              aria-label="Cerrar artículo"
              class="shrink-0 rounded-lg border border-nova-border bg-nova-card px-3 py-1.5 font-sans text-sm font-semibold text-nova-text transition-colors hover:border-nova-primary hover:text-nova-title"
            >
              ✕
            </button>
          </div>

          <!-- Puntos clave -->
          <div class="mt-6 rounded-xl border border-nova-border bg-nova-card p-5">
            <h3 class="font-display text-sm font-bold tracking-wider uppercase text-nova-primary">
              Puntos clave
            </h3>
            <ul class="mt-3 space-y-2">
              @for (item of currentPost.keyTakeaways; track item) {
                <li class="flex items-start gap-2.5 font-sans text-sm leading-relaxed text-nova-text">
                  <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-nova-primary"></span>
                  <span>{{ item }}</span>
                </li>
              }
            </ul>
          </div>

          <!-- Secciones del artículo -->
          <div class="mt-7 space-y-7">
            @for (section of currentPost.sections; track section.heading) {
              <section class="space-y-3">
                <h3 class="font-display text-xl font-bold text-nova-title">
                  {{ section.heading }}
                </h3>

                @for (paragraph of section.paragraphs; track paragraph) {
                  <p class="font-sans text-sm leading-relaxed text-nova-text sm:text-base">
                    {{ paragraph }}
                  </p>
                }

                @if (section.bulletPoints && section.bulletPoints.length > 0) {
                  <ul class="mt-2 space-y-2 pl-1">
                    @for (bullet of section.bulletPoints; track bullet) {
                      <li class="flex items-start gap-2.5 font-sans text-sm leading-relaxed text-nova-text">
                        <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-nova-secondary"></span>
                        <span>{{ bullet }}</span>
                      </li>
                    }
                  </ul>
                }

                @if (section.codeSnippet; as snippet) {
                  <div class="mt-4 overflow-hidden rounded-xl border border-nova-border bg-nova-background">
                    <div
                      class="flex items-center justify-between border-b border-nova-border bg-nova-card px-4 py-2 text-xs text-nova-secondary"
                    >
                      <span class="font-mono font-medium text-nova-title">
                        {{ snippet.filename ?? snippet.language }}
                      </span>
                      <span class="uppercase">{{ snippet.language }}</span>
                    </div>
                    <pre class="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-nova-text sm:text-sm"><code>{{ snippet.code }}</code></pre>
                  </div>
                }
              </section>
            }
          </div>

          <!-- Etiquetas y enlace relacionado -->
          <div
            class="mt-8 flex flex-col gap-4 border-t border-nova-border pt-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <div class="flex flex-wrap gap-1.5">
              @for (tag of currentPost.tags; track tag) {
                <span class="rounded-md bg-nova-card px-2.5 py-1 font-sans text-xs text-nova-secondary">
                  #{{ tag }}
                </span>
              }
            </div>

            <div class="flex flex-wrap items-center gap-3">
              @if (currentPost.relatedRepoUrl) {
                <a
                  [href]="currentPost.relatedRepoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="rounded-lg border border-nova-border bg-nova-card px-4 py-2 font-sans text-xs font-semibold text-nova-primary transition-colors hover:border-nova-primary sm:text-sm"
                >
                  {{ currentPost.relatedRepoLabel ?? 'Ver repositorio' }} ↗
                </a>
              }

              <button
                type="button"
                (click)="closeModal.emit()"
                class="rounded-lg bg-nova-primary px-4 py-2 font-sans text-xs font-semibold text-nova-background transition-opacity hover:opacity-90 sm:text-sm"
              >
                Cerrar lectura
              </button>
            </div>
          </div>
        </div>
      </div>
    }
  `,
})
export class BlogArticleModalComponent {
  readonly post = input<BlogPost | null>(null);
  readonly closeModal = output<void>();

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeModal.emit();
    }
  }
}