import {ChangeDetectionStrategy, Component, input, output} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {RouterLink} from '@angular/router';
import {BUSINESS_CONFIG} from '../../config/business.config';
import {FREE_TRIAL_PROPOSED_TERMS} from '../../data/fitness.data';

@Component({
  selector: 'app-reviews-trial',
  imports: [MatIconModule, RouterLink],
  templateUrl: './reviews-trial.html',
  styleUrl: './reviews-trial.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReviewsTrialComponent {
  readonly section = input<'all' | 'reviews' | 'free-trial'>('all');
  readonly bookFreeTrialClicked = output<void>();
  readonly viewTransformationsClicked = output<void>();

  readonly reviewsConfig = BUSINESS_CONFIG.googleReviews;
  readonly featuredReviews = BUSINESS_CONFIG.googleReviews.featuredGoogleReviews;
  readonly proposedTerms = FREE_TRIAL_PROPOSED_TERMS;
}
