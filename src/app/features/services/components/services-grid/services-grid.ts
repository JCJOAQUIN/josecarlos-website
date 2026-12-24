import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import {
  ServiceCategory,
  ServiceCategoryOption,
  ServiceOffering,
} from '../../models/services.model';

@Component({
  selector: 'app-services-grid',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div>
      <!-- Barra de filtro por categoría -->
      <div
        class="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-nova-border bg-nova-surface p-4 sm:p-5"
        role="region"
        aria-label="Filtrar servicios por área"
      >
        <div class="flex flex-wrap items-center gap-2" role="group" aria-label="Categorías de servicio">
          @for (category of categories(); track category.id) {
            <button
              type="button"
              (click)="categoryChange.emit(category.id)"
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

        <p class="font-sans text-xs text-nova-secondary">
          Mostrando <span class="font-semibold text-nova-title">{{ offerings().length }}</span> de
          <span class="font-semibold text-nova-title">{{ totalCount() }}</span> servicios
        </p>
      </div>

      <!-- Tarjetas de servicios -->
      <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        @for (service of offerings(); track service.id) {
          <article
            class="flex flex-col justify-between rounded-2xl border border-nova-border bg-nova-card p-6 transition-colors hover:border-nova-primary/60"
          >
            <div>
              <div class="flex items-center justify-between gap-2 text-xs">
                <span
                  class="rounded-md border border-nova-border bg-nova-surface px-2.5 py-1 font-medium text-nova-primary"
                >
                  {{ service.categoryLabel }}
                </span>

                @if (service.featured) {
                  <span class="font-sans font-medium text-nova-secondary">
                    Servicio principal
                  </span>
                }
              </div>

              <h2 class="mt-4 font-display text-xl font-bold tracking-tight text-nova-title">
                {{ service.title }}
              </h2>

              <p class="mt-2.5 font-sans text-sm leading-relaxed text-nova-text">
                {{ service.summary }}
              </p>

              <!-- Entregables -->
              <div class="mt-5">
                <h3 class="font-display text-xs font-bold tracking-wider uppercase text-nova-secondary">
                  Entregables clave
                </h3>
                <ul class="mt-2.5 space-y-2">
                  @for (item of service.deliverables; track item) {
                    <li class="flex items-start gap-2.5 font-sans text-sm leading-relaxed text-nova-text">
                      <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-nova-primary"></span>
                      <span>{{ item }}</span>
                    </li>
                  }
                </ul>
              </div>

              <!-- Ideal para -->
              <div class="mt-5 rounded-xl border border-nova-border bg-nova-surface p-3.5">
                <p class="font-sans text-xs leading-relaxed text-nova-text">
                  <span class="font-semibold text-nova-title">Ideal para: </span>
                  {{ service.idealFor }}
                </p>
              </div>
            </div>

            <!-- Stack -->
            <div class="mt-6 flex flex-wrap gap-1.5 border-t border-nova-border pt-4">
              @for (tech of service.stack; track tech) {
                <span class="rounded-md bg-nova-surface px-2.5 py-1 font-sans text-xs text-nova-secondary">
                  {{ tech }}
                </span>
              }
            </div>
          </article>
        }
      </div>
    </div>
  `,
})
export class ServicesGridComponent {
  readonly categories = input.required<ServiceCategoryOption[]>();
  readonly selectedCategory = input.required<ServiceCategory>();
  readonly offerings = input.required<ServiceOffering[]>();
  readonly totalCount = input.required<number>();

  readonly categoryChange = output<ServiceCategory>();
}