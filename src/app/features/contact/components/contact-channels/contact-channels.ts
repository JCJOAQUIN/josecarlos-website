import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input, PLATFORM_ID, signal } from '@angular/core';
import { ContactChannelItem } from '../../models/model';

@Component({
  selector: 'app-contact-channels',
  templateUrl: './contact-channels.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactChannelsComponent {
  private readonly platformId = inject(PLATFORM_ID);

  readonly channels = input.required<ContactChannelItem[]>();
  readonly copiedId = signal<string | null>(null);

  async copyValue(item: ContactChannelItem): Promise<void> {
    if (!isPlatformBrowser(this.platformId) || !navigator.clipboard) {
      return;
    }

    try {
      await navigator.clipboard.writeText(item.value);
      this.copiedId.set(item.id);
      setTimeout(() => {
        if (this.copiedId() === item.id) {
          this.copiedId.set(null);
        }
      }, 2000);
    } catch {
      this.copiedId.set(null);
    }
  }
}