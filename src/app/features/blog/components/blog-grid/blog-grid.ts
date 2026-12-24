import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { BlogPost } from '../../models/blog.model';

@Component({
  selector: 'app-blog-grid',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (posts().length === 0) {
      <div
        class="rounded-2xl border border-nova-border bg-nova-surface px-6 py-12 text-center"
      >
        <h2 class="font-display text-lg font-semibold text-nova-title">
          No se encontraron artículos con ese filtro
        </h2>
        <p class="mt-2 font-sans text-sm text-nova-text">
          Prueba con otra palabra clave, etiqueta o cambia la categoría seleccionada.
        </p>
        <button
          type="button"
          (click)="clearFilters.emit()"
          class="mt-5 rounded-lg bg-nova-primary px-4 py-2 font-sans text-sm font-semibold text-nova-background transition-opacity hover:opacity-90"
        >
          Ver todos los artículos
        </button>
      </div>
    } @else {
      <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
        @for (post of posts(); track post.id) {
          <article
            class="flex flex-col justify-between rounded-2xl border border-nova-border bg-nova-card p-6 transition-colors hover:border-nova-primary/60"
          >
            <div>
              <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span
                  class="rounded-md border border-nova-border bg-nova-surface px-2.5 py-1 font-medium text-nova-primary"
                >
                  {{ post.categoryLabel }}
                </span>

                <span class="font-sans text-nova-secondary">
                  {{ post.publishedAt }} · {{ post.readingTimeMinutes }} min de lectura
                </span>
              </div>

              <h2 class="mt-4 font-display text-xl font-bold tracking-tight text-nova-title">
                {{ post.title }}
              </h2>

              <p class="mt-1.5 font-sans text-sm font-medium text-nova-secondary">
                {{ post.subtitle }}
              </p>

              <p class="mt-3 font-sans text-sm leading-relaxed text-nova-text">
                {{ post.summary }}
              </p>

              <div class="mt-4 flex flex-wrap gap-1.5" aria-label="Etiquetas del artículo">
                @for (tag of post.tags; track tag) {
                  <span
                    class="rounded-md bg-nova-surface px-2.5 py-1 font-sans text-xs text-nova-text"
                  >
                    #{{ tag }}
                  </span>
                }
              </div>
            </div>

            <div class="mt-6 flex items-center justify-between border-t border-nova-border pt-4">
              @if (post.featured) {
                <span class="font-sans text-xs font-medium text-nova-primary">
                  Artículo destacado
                </span>
              } @else {
                <span class="font-sans text-xs text-nova-secondary">Nota técnica</span>
              }

              <button
                type="button"
                (click)="selectPost.emit(post)"
                class="inline-flex items-center gap-1.5 rounded-lg bg-nova-primary px-3.5 py-2 font-sans text-xs font-semibold text-nova-background transition-opacity hover:opacity-90 sm:text-sm"
              >
                Leer artículo
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </article>
        }
      </div>
    }
  `,
})
export class BlogGridComponent {
  readonly posts = input.required<BlogPost[]>();
  readonly selectPost = output<BlogPost>();
  readonly clearFilters = output<void>();
}