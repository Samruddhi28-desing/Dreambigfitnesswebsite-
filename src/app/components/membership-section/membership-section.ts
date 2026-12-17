import {ChangeDetectionStrategy, Component, output} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {BUSINESS_CONFIG, buildWhatsAppUrl} from '../../config/business.config';
import {
  MEMBERSHIP_PLANS,
  PERSONAL_TRAINING_OPTIONS,
  SPECIAL_OFFERS,
} from '../../data/fitness.data';

@Component({
  selector: 'app-membership-section',
  imports: [MatIconModule],
  templateUrl: './membership-section.html',
  styleUrl: './membership-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MembershipSectionComponent {
  readonly selectPlanForEnquiry = output<{
    plan: string;
    personalTraining?: 'Yes' | 'No';
    source?: string;
  }>();

  readonly showPrices = BUSINESS_CONFIG.pricing.showMembershipPrices;
  readonly noRegNote = BUSINESS_CONFIG.pricing.noRegistrationChargesNote;
  readonly approvalNote = BUSINESS_CONFIG.pricing.managementApprovalNote;

  readonly plans = MEMBERSHIP_PLANS;
  readonly personalTrainingOptions = PERSONAL_TRAINING_OPTIONS;
  readonly specialOffers = SPECIAL_OFFERS;

  getWhatsAppPricingUrl(planLabel: string): string {
    return buildWhatsAppUrl(
      `Hello Dream Big Fitness! Please share the confirmed pricing and current applicable offers for ${planLabel}.`
    );
  }
}
