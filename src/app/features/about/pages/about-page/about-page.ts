import { Component, afterNextRender, inject } from '@angular/core';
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
export class AboutPage {
  private readonly flowbite = inject(FlowbiteService);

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
}
