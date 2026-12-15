import { Component, input } from '@angular/core';
import { AboutHeroContent } from '../../models/about.model';

@Component({
  selector: 'app-about-hero',
  imports: [],
  templateUrl: './about-hero.html',
  styleUrl: './about-hero.scss',
})
export class AboutHeroComponent {
  readonly content = input.required<AboutHeroContent>();
}
