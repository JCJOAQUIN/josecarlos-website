import { Component, OnInit, afterNextRender, computed, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { FlowbiteService } from '../../../../core/services/flowbite.service';
import { PortfolioCtaComponent } from '../../components/portfolio-cta/portfolio-cta';
import { PortfolioDetailModalComponent } from '../../components/portfolio-detail-modal/portfolio-detail-modal';
import { PortfolioFiltersComponent } from '../../components/portfolio-filters/portfolio-filters';
import { PortfolioGridComponent } from '../../components/portfolio-grid/portfolio-grid';
import { PortfolioHeroComponent } from '../../components/portfolio-hero.ts/portfolio-hero';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_CTA_CONTENT,
  PORTFOLIO_HERO_CONTENT,
  PORTFOLIO_PROJECTS,
} from '../../data/portfolio.data';
import { PortfolioProject, ProjectCategory } from '../../models/portfolio.model';

@Component({
  selector: 'app-portfolio-page',
  imports: [
    PortfolioHeroComponent,
    PortfolioFiltersComponent,
    PortfolioGridComponent,
    PortfolioDetailModalComponent,
    PortfolioCtaComponent,
  ],
  templateUrl: './portfolio-page.html',
})
export class PortfolioPage implements OnInit {
  private readonly flowbite = inject(FlowbiteService);
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);

  protected readonly heroContent = PORTFOLIO_HERO_CONTENT;
  protected readonly categories = PORTFOLIO_CATEGORIES;
  protected readonly projects = PORTFOLIO_PROJECTS;
  protected readonly ctaContent = PORTFOLIO_CTA_CONTENT;

  protected readonly selectedCategory = signal<ProjectCategory>('all');
  protected readonly searchQuery = signal<string>('');
  protected readonly selectedProject = signal<PortfolioProject | null>(null);

  protected readonly filteredProjects = computed(() => {
    const category = this.selectedCategory();
    const query = this.searchQuery().trim().toLowerCase();

    return this.projects.filter((project) => {
      const matchesCategory = category === 'all' || project.category === category;
      if (!matchesCategory) {
        return false;
      }

      if (!query) {
        return true;
      }

      const searchableText = [
        project.title,
        project.subtitle,
        project.summary,
        project.role,
        project.organization,
        project.categoryLabel,
        ...project.stack,
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(query);
    });
  });

  constructor() {
    afterNextRender(() => {
      this.flowbite.loadFlowbite((flowbite) => {
        flowbite.initFlowbite();
      });
    });
  }

  ngOnInit(): void {
    const pageTitle = 'Portafolio · Jose Carlos Joaquin Vazquez | Proyectos .NET, Angular, Python y SQL Server';
    const pageDescription =
      'Proyectos y casos de estudio de desarrollo full stack, APIs backend con .NET y SQL Server, flujos ETL con Python y aplicaciones web con Angular.';

    this.titleService.setTitle(pageTitle);
    this.metaService.updateTag({ name: 'description', content: pageDescription });
    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    this.metaService.updateTag({ property: 'og:title', content: pageTitle });
    this.metaService.updateTag({ property: 'og:description', content: pageDescription });
    this.metaService.updateTag({ property: 'og:locale', content: 'es_MX' });
  }

  protected onCategoryChange(category: ProjectCategory): void {
    this.selectedCategory.set(category);
  }

  protected onSearchChange(query: string): void {
    this.searchQuery.set(query);
  }

  protected resetFilters(): void {
    this.selectedCategory.set('all');
    this.searchQuery.set('');
  }

  protected openProjectDetail(project: PortfolioProject): void {
    this.selectedProject.set(project);
  }

  protected closeProjectDetail(): void {
    this.selectedProject.set(null);
  }
}