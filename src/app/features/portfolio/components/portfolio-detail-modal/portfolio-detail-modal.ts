import { Component, HostListener, input, output } from '@angular/core';
import { PortfolioProject } from '../../models/portfolio.model';

@Component({
  selector: 'app-portfolio-detail-modal',
  templateUrl: './portfolio-detail-modal.html',
})
export class PortfolioDetailModalComponent {
  readonly project = input<PortfolioProject | null>(null);
  readonly closeModal = output<void>();

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    if (this.project()) {
      this.closeModal.emit();
    }
  }
}