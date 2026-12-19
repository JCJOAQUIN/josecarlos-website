import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContactCtaContent } from '../../models/model';

@Component({
  selector: 'app-contact-cta',
  imports: [RouterLink],
  templateUrl: './contact-cta.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactCtaComponent {
  readonly content = input.required<ContactCtaContent>();
}