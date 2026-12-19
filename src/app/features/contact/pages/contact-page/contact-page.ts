import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ContactChannelsComponent } from '../../components/contact-channels/contact-channels';
import { ContactCtaComponent } from '../../components/contact-cta/contact-cta';
import { ContactFormComponent } from '../../components/contact-form/contact-form';
import { ContactHeroComponent } from '../../components/contact-hero/contact-hero';
import {
  CONTACT_CHANNELS_DATA,
  CONTACT_CTA_DATA,
  CONTACT_HERO_DATA,
} from '../../data/data';

@Component({
  selector: 'app-contact-page',
  imports: [
    ContactHeroComponent,
    ContactFormComponent,
    ContactChannelsComponent,
    ContactCtaComponent,
  ],
  templateUrl: './contact-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactPageComponent implements OnInit {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  readonly heroData = CONTACT_HERO_DATA;
  readonly channelsData = CONTACT_CHANNELS_DATA;
  readonly ctaData = CONTACT_CTA_DATA;

  ngOnInit(): void {
    this.title.setTitle('Contacto | José Carlos — Project NOVA');
    this.meta.updateTag({
      name: 'description',
      content:
        'Ponte en contacto con José Carlos Joaquín Vázquez para proyectos de desarrollo web, backend .NET / C#, automatización ETL o colaboraciones técnicas.',
    });
    this.meta.updateTag({
      property: 'og:title',
      content: 'Contacto | José Carlos — Project NOVA',
    });
    this.meta.updateTag({
      property: 'og:description',
      content:
        'Envía un mensaje directo o conecta por correo, GitHub o LinkedIn.',
    });
  }
}