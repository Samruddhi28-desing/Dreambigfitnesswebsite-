import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {HeroComponent} from '../../components/hero/hero';
import {StatsStripComponent} from '../../components/stats-strip/stats-strip';
import {NavigationActionService} from '../../services/navigation-action.service';

@Component({
  selector: 'app-home-page',
  imports: [HeroComponent, StatsStripComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero
      (bookTrialClicked)="nav.openFreeTrial()"
      (joinNowClicked)="nav.goToJoinNow()"
    />
    <app-stats-strip />
  `,
})
export class HomePage {
  readonly nav = inject(NavigationActionService);
}
