import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {BUSINESS_CONFIG} from '../../config/business.config';
import {
  COMMUNITY_EVENTS_LIST,
  COMMUNITY_EVENT_GALLERY,
  GYM_TIMINGS,
  WHY_CHOOSE_ITEMS,
} from '../../data/fitness.data';

@Component({
  selector: 'app-timings-events',
  imports: [MatIconModule],
  templateUrl: './timings-events.html',
  styleUrl: './timings-events.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimingsEventsComponent {
  readonly section = input<'all' | 'timings' | 'why-choose' | 'events'>('all');

  readonly timings = GYM_TIMINGS;
  readonly festivalAnnouncement = BUSINESS_CONFIG.festivalAnnouncement;
  readonly whyChooseItems = WHY_CHOOSE_ITEMS;
  readonly communityActivities = COMMUNITY_EVENTS_LIST;
  readonly eventGallery = COMMUNITY_EVENT_GALLERY;
}
