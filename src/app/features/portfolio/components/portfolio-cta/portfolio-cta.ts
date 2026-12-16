import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PortfolioCtaContent } from '../../models/portfolio.model';

@Component({
  selector: 'app-portfolio-cta',
  imports: [RouterLink],
  templateUrl: './portfolio-cta.html',
})
export class PortfolioCtaComponent {
  readonly content = input.required<PortfolioCtaContent>();
}