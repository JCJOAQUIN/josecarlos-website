import { Component, computed, input, signal } from '@angular/core';
import { TimelineEntry } from '../../models/about.model';

type TimelineFilter = 'all' | 'experience' | 'education';

@Component({
  selector: 'app-about-timeline',
  imports: [],
  templateUrl: './about-timeline.html',
  styleUrl: './about-timeline.scss',
})
export class AboutTimelineComponent {
  readonly entries = input.required<TimelineEntry[]>();
  readonly activeFilter = signal<TimelineFilter>('all');

  readonly filteredEntries = computed(() => {
    const filter = this.activeFilter();
    const list = this.entries();
    if (filter === 'all') {
      return list;
    }
    if (filter === 'education') {
      return list.filter((item) => item.category === 'education' || item.category === 'certification');
    }
    return list.filter((item) => item.category === filter);
  });

  setFilter(filter: TimelineFilter): void {
    this.activeFilter.set(filter);
  }
}
