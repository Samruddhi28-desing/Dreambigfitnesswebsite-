import {ChangeDetectionStrategy, Component} from '@angular/core';
import {TimingsEventsComponent} from '../../components/timings-events/timings-events';

@Component({
  selector: 'app-events-page',
  imports: [TimingsEventsComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<app-timings-events section="events" />`,
})
export class EventsPage {}
