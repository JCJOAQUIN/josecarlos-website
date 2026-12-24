import { Component, OnInit, afterNextRender, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { FlowbiteService } from '../../../../core/services/flowbite.service';
import { AboutCtaComponent } from '../../components/about-cta/about-cta';
import { AboutHeroComponent } from '../../components/about-hero/about-hero';
import { AboutPrinciplesComponent } from '../../components/about-principles/about-principles';
import { AboutTimelineComponent } from '../../components/about-timeline/about-timeline';
import {
  ABOUT_CTA_CONTENT,
  ABOUT_HERO_CONTENT,
  ABOUT_PRINCIPLES,
  ABOUT_TIMELINE_ENTRIES,
} from '../../data/about.data';

@Component({
  selector: 'app-about-page',
  imports: [
    AboutHeroComponent,
    AboutTimelineComponent,
    AboutPrinciplesComponent,
    AboutCtaComponent,
  ],
  templateUrl: './about-page.html',
  styleUrl: './about-page.scss',
})
export class AboutPage implements OnInit {
  private readonly flowbite = inject(FlowbiteService);
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);

  protected readonly heroContent = ABOUT_HERO_CONTENT;
  protected readonly timelineEntries = ABOUT_TIMELINE_ENTRIES;
  protected readonly principles = ABOUT_PRINCIPLES;
  protected readonly ctaContent = ABOUT_CTA_CONTENT;

  constructor() {
    afterNextRender(() => {
      this.flowbite.loadFlowbite((flowbite) => {
        flowbite.initFlowbite();
      });
    });
  }
  
  ngOnInit(): void {
    const pageTitle = 'Sobre mí · Jose Carlos Joaquin Vazquez | Desarrollador Full Stack (.NET y SQL Server)';
    const pageDescription =
      'Ingeniero en Sistemas Computacionales con más de 5 años de experiencia en C#, .NET, SQL Server, flujos ETL con Python, PHP/Laravel y Angular.';

    this.titleService.setTitle(pageTitle);

    this.metaService.updateTag({
      name: 'description',
      content: pageDescription,
    });

    this.metaService.updateTag({
      property: 'og:type',
      content: 'profile',
    });
    this.metaService.updateTag({
      property: 'og:title',
      content: pageTitle,
    });
    this.metaService.updateTag({
      property: 'og:description',
      content: pageDescription,
    });
    this.metaService.updateTag({
      property: 'og:locale',
      content: 'es_MX',
    });
  }

}
