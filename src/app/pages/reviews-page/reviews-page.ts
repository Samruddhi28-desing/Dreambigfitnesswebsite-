import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {ReviewsTrialComponent} from '../../components/reviews-trial/reviews-trial';
import {NavigationActionService} from '../../services/navigation-action.service';

@Component({
  selector: 'app-reviews-page',
  imports: [ReviewsTrialComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-reviews-trial
      section="reviews"
      (viewTransformationsClicked)="nav.goToGallery('All')"
    />
  `,
})
export class ReviewsPage {
  readonly nav = inject(NavigationActionService);
}
