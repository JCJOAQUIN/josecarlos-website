import { Component, input, output } from '@angular/core';
import { PortfolioProject } from '../../models/portfolio.model';

@Component({
  selector: 'app-portfolio-grid',
  templateUrl: './portfolio-grid.html',
})
export class PortfolioGridComponent {
  readonly projects = input.required<PortfolioProject[]>();
  readonly selectProject = output<PortfolioProject>();
  readonly clearFilters = output<void>();
}