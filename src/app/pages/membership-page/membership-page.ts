import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {MembershipSectionComponent} from '../../components/membership-section/membership-section';
import {NavigationActionService} from '../../services/navigation-action.service';

@Component({
  selector: 'app-membership-page',
  imports: [MembershipSectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-membership-section
      (selectPlanForEnquiry)="nav.goToEnquiry({plan: $event.plan, freeTrial: $event.plan === 'Free Trial' ? 'Yes' : 'No', personalTraining: $event.personalTraining ?? ($event.plan === 'Personal Training' ? 'Yes' : 'No'), source: $event.source ?? $event.plan + ' Enquiry'})"
    />
  `,
})
export class MembershipPage {
  readonly nav = inject(NavigationActionService);
}
