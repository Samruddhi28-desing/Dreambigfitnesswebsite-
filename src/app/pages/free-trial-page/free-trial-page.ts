import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {ReviewsTrialComponent} from '../../components/reviews-trial/reviews-trial';
import {NavigationActionService} from '../../services/navigation-action.service';

@Component({
  selector: 'app-free-trial-page',
  imports: [ReviewsTrialComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-reviews-trial
      section="free-trial"
      (bookFreeTrialClicked)="nav.openFreeTrial()"
    />
  `,
})
export class FreeTrialPage {
  readonly nav = inject(NavigationActionService);
}
