import { Component, input } from '@angular/core';
import { PortfolioHeroContent } from '../../models/portfolio.model';

@Component({
  selector: 'app-portfolio-hero',
  templateUrl: './portfolio-hero.html',
})
export class PortfolioHeroComponent {
  readonly content = input.required<PortfolioHeroContent>();
}