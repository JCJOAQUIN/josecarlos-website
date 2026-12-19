import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ContactHeroContent } from '../../models/model';

@Component({
  selector: 'app-contact-hero',
  templateUrl: './contact-hero.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactHeroComponent {
  readonly content = input.required<ContactHeroContent>();
}