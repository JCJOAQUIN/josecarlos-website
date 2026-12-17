import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { initFlowbite } from 'flowbite';
import {
  SERVICE_CATEGORIES,
  SERVICE_ENGAGEMENT_MODELS,
  SERVICE_OFFERINGS,
  SERVICE_PROCESS_STEPS,
  SERVICES_CTA_CONTENT,
  SERVICES_HERO_CONTENT,
} from '../../data/services.data';
import { ServiceCategory, ServiceOffering } from '../../models/services.model';
import { ServicesCtaComponent } from '../../components/services-cta/services-cta';
import { ServicesGridComponent } from '../../components/services-grid/services-grid';
import { ServicesHeroComponent } from '../../components/services-hero/services-hero';
import { ServicesProcessComponent } from '../../components/services-process/services-process';

@Component({
  selector: 'app-services-page',
  standalone: true,
  imports: [
    ServicesHeroComponent,
    ServicesGridComponent,
    ServicesProcessComponent,
    ServicesCtaComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-screen bg-nova-background text-nova-text">
      <app-services-hero [content]="heroContent" />

      <section
        aria-label="Catálogo de servicios de ingeniería"
        class="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8"
      >
        <app-services-grid
          [categories]="categories"
          [selectedCategory]="selectedCategory()"
          [offerings]="filteredOfferings()"
          [totalCount]="offerings.length"
          (categoryChange)="onCategoryChange($event)"
        />
      </section>

      <app-services-process
        [steps]="processSteps"
        [engagementModels]="engagementModels"
      />

      <app-services-cta [content]="ctaContent" />
    </div>
  `,
})
export class ServicesPageComponent implements OnInit {
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);

  readonly heroContent = SERVICES_HERO_CONTENT;
  readonly categories = SERVICE_CATEGORIES;
  readonly offerings = SERVICE_OFFERINGS;
  readonly processSteps = SERVICE_PROCESS_STEPS;
  readonly engagementModels = SERVICE_ENGAGEMENT_MODELS;
  readonly ctaContent = SERVICES_CTA_CONTENT;

  readonly selectedCategory = signal<ServiceCategory>('all');

  readonly filteredOfferings = computed<ServiceOffering[]>(() => {
    const category = this.selectedCategory();
    if (category === 'all') {
      return this.offerings;
    }
    return this.offerings.filter((service) => service.category === category);
  });

  constructor() {
    afterNextRender(() => {
      initFlowbite();
    });
  }

  ngOnInit(): void {
    const pageTitle = 'Servicios · José Carlos Joaquín | Project NOVA';
    const pageDescription =
      'Servicios de desarrollo de software (.NET, Angular, SQL Server), arquitectura modular, consultoría técnica y automatización ETL bajo estándares BBEF.';

    this.titleService.setTitle(pageTitle);
    this.metaService.updateTag({ name: 'description', content: pageDescription });
    this.metaService.updateTag({ property: 'og:title', content: pageTitle });
    this.metaService.updateTag({ property: 'og:description', content: pageDescription });
    this.metaService.updateTag({ property: 'og:type', content: 'website' });
  }

  onCategoryChange(category: ServiceCategory): void {
    this.selectedCategory.set(category);
  }
}