import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ServiceEngagementModel, ServiceProcessStep } from '../../models/services.model';

@Component({
  selector: 'app-services-process',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      aria-labelledby="services-process-heading"
      class="border-t border-nova-border bg-nova-surface py-14 sm:py-16"
    >
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <!-- Metodología de trabajo -->
        <div>
          <p class="font-display text-xs font-semibold tracking-[0.14em] uppercase text-nova-primary">
            Metodología de ejecución
          </p>
          <h2
            id="services-process-heading"
            class="mt-2 font-display text-2xl font-bold tracking-tight text-nova-title sm:text-3xl"
          >
            Cómo trabajamos de principio a fin
          </h2>
          <p class="mt-3 max-w-2xl font-sans text-sm leading-relaxed text-nova-text sm:text-base">
            Cada proyecto sigue un flujo transparente bajo el enfoque Documentation First de BBEF para
            reducir incertidumbre y asegurar entregas mantenibles.
          </p>

          <ol class="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            @for (step of steps(); track step.stepNumber) {
              <li
                class="flex flex-col justify-between rounded-2xl border border-nova-border bg-nova-card p-5"
              >
                <div>
                  <span class="font-display text-2xl font-bold text-nova-primary">
                    {{ step.stepNumber }}
                  </span>
                  <h3 class="mt-3 font-display text-base font-bold text-nova-title">
                    {{ step.title }}
                  </h3>
                  <p class="mt-2 font-sans text-sm leading-relaxed text-nova-text">
                    {{ step.description }}
                  </p>
                </div>

                <div class="mt-5 border-t border-nova-border pt-3">
                  <p class="font-sans text-xs font-medium text-nova-secondary">
                    Entregable: <span class="text-nova-title">{{ step.output }}</span>
                  </p>
                </div>
              </li>
            }
          </ol>
        </div>

        <!-- Modelos de colaboración -->
        <div class="mt-16 border-t border-nova-border pt-14">
          <p class="font-display text-xs font-semibold tracking-[0.14em] uppercase text-nova-primary">
            Modalidades de colaboración
          </p>
          <h2 class="mt-2 font-display text-2xl font-bold tracking-tight text-nova-title sm:text-3xl">
            Opciones adaptadas a tu necesidad
          </h2>

          <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            @for (model of engagementModels(); track model.id) {
              <article
                class="flex flex-col justify-between rounded-2xl border border-nova-border bg-nova-card p-6 transition-colors hover:border-nova-primary/60"
              >
                <div>
                  <span
                    class="inline-block rounded-md border border-nova-border bg-nova-surface px-2.5 py-1 font-sans text-xs font-medium text-nova-primary"
                  >
                    {{ model.badge }}
                  </span>

                  <h3 class="mt-4 font-display text-lg font-bold text-nova-title">
                    {{ model.title }}
                  </h3>

                  <p class="mt-2 font-sans text-sm leading-relaxed text-nova-text">
                    {{ model.description }}
                  </p>

                  <ul class="mt-4 space-y-2">
                    @for (item of model.highlights; track item) {
                      <li class="flex items-start gap-2.5 font-sans text-sm text-nova-text">
                        <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-nova-primary"></span>
                        <span>{{ item }}</span>
                      </li>
                    }
                  </ul>
                </div>

                <div class="mt-6 rounded-xl border border-nova-border bg-nova-surface p-3.5">
                  <p class="font-sans text-xs leading-relaxed text-nova-text">
                    <span class="font-semibold text-nova-title">Recomendado para: </span>
                    {{ model.recommendedFor }}
                  </p>
                </div>
              </article>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ServicesProcessComponent {
  readonly steps = input.required<ServiceProcessStep[]>();
  readonly engagementModels = input.required<ServiceEngagementModel[]>();
}