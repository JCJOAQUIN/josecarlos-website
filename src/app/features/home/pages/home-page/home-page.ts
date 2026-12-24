import { Component, inject, afterNextRender } from '@angular/core';
import { FlowbiteService } from '../../../../core/services/flowbite.service';
import { Hero } from '../../components/hero/hero';
import { ServicesSectionComponent } from '../../components/services-section/services-section';
@Component({
  selector: 'app-home-page',
  imports: [Hero, ServicesSectionComponent],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage {
  private readonly flowbite = inject(FlowbiteService);

  constructor() {
    afterNextRender(() => {
      this.flowbite.loadFlowbite((flowbite) => {
        flowbite.initFlowbite();
      });
    });
  }
}
