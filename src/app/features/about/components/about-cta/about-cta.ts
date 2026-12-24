import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AboutCtaContent } from '../../models/about.model';

@Component({
  selector: 'app-about-cta',
  imports: [RouterLink],
  templateUrl: './about-cta.html',
  styleUrl: './about-cta.scss',
})
export class AboutCtaComponent {
  readonly content = input.required<AboutCtaContent>();
}
