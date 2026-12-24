import { Component, input } from '@angular/core';
import { EngineeringPrinciple } from '../../models/about.model';

@Component({
  selector: 'app-about-principles',
  imports: [],
  templateUrl: './about-principles.html',
  styleUrl: './about-principles.scss',
})
export class AboutPrinciplesComponent {
  readonly principles = input.required<EngineeringPrinciple[]>();
}
