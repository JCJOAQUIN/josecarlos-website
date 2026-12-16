import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { BlogCategory, BlogCategoryOption } from '../../models/blog.model';

@Component({
  selector: 'app-blog-filters',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="rounded-2xl border border-nova-border bg-nova-surface p-4 sm:p-5"
      role="region"
      aria-label="Filtros y búsqueda de artículos técnicos"
    >
      <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <!-- Categorías -->
        <div class="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar por categoría">
          @for (category of categories(); track category.id) {
            <button
              type="button"
              (click)="selectCategory(category.id)"
              [attr.aria-pressed]="selectedCategory() === category.id"
              [class]="
                selectedCategory() === category.id
                  ? 'rounded-lg bg-nova-primary px-3.5 py-2 font-sans text-xs font-semibold text-nova-background transition-colors sm:text-sm'
                  : 'rounded-lg border border-nova-border bg-nova-card px-3.5 py-2 font-sans text-xs font-medium text-nova-text transition-colors hover:border-nova-primary hover:text-nova-title sm:text-sm'
              "
            >
              {{ category.label }}
            </button>
          }
        </div>

        <!-- Búsqueda -->
        <div class="flex w-full items-center gap-2 lg:w-80">
          <label for="blog-search-input" class="sr-only">
            Buscar artículos por título, etiqueta o tema
          </label>
          <input
            id="blog-search-input"
            type="search"
            [value]="searchQuery()"
            (input)="onSearchInput($event)"
            placeholder="Buscar por tema, tag o stack..."
            class="w-full rounded-lg border border-nova-border bg-nova-card px-3.5 py-2 font-sans text-sm text-nova-title placeholder:text-nova-secondary focus:border-nova-primary focus:ring-2 focus:ring-nova-primary/30 focus:outline-none"
          />

          @if (searchQuery().trim().length > 0 || selectedCategory() !== 'all') {
            <button
              type="button"
              (click)="resetFilters.emit()"
              class="shrink-0 rounded-lg border border-nova-border bg-nova-background px-3 py-2 font-sans text-xs font-medium text-nova-secondary transition-colors hover:border-nova-primary hover:text-nova-title"
            >
              Limpiar
            </button>
          }
        </div>
      </div>

      <!-- Contador de resultados -->
      <p class="mt-3.5 font-sans text-xs text-nova-secondary">
        Mostrando <span class="font-semibold text-nova-title">{{ resultsCount() }}</span> de
        <span class="font-semibold text-nova-title">{{ totalCount() }}</span> artículos
      </p>
    </div>
  `,
})
export class BlogFiltersComponent {
  readonly categories = input.required<BlogCategoryOption[]>();
  readonly selectedCategory = input.required<BlogCategory>();
  readonly searchQuery = input.required<string>();
  readonly resultsCount = input.required<number>();
  readonly totalCount = input.required<number>();

  readonly categoryChange = output<BlogCategory>();
  readonly searchChange = output<string>();
  readonly resetFilters = output<void>();

  selectCategory(category: BlogCategory): void {
    this.categoryChange.emit(category);
  }

  onSearchInput(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    this.searchChange.emit(target?.value ?? '');
  }
}