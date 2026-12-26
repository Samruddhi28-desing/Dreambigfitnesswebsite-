import {ChangeDetectionStrategy, Component} from '@angular/core';
import {TimingsEventsComponent} from '../../components/timings-events/timings-events';

@Component({
  selector: 'app-why-choose-page',
  imports: [TimingsEventsComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<app-timings-events section="why-choose" />`,
})
export class WhyChoosePage {}
