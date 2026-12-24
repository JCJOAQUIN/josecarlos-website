import { Component, input, output } from '@angular/core';
import { ProjectCategory, ProjectCategoryOption } from '../../models/portfolio.model';

@Component({
  selector: 'app-portfolio-filters',
  templateUrl: './portfolio-filters.html',
})
export class PortfolioFiltersComponent {
  readonly categories = input.required<ProjectCategoryOption[]>();
  readonly selectedCategory = input.required<ProjectCategory>();
  readonly searchQuery = input.required<string>();
  readonly resultsCount = input.required<number>();

  readonly categoryChange = output<ProjectCategory>();
  readonly searchChange = output<string>();
  readonly resetFilters = output<void>();

  protected onSearchInput(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    this.searchChange.emit(target?.value ?? '');
  }
}