import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {ServicesSectionComponent} from '../../components/services-section/services-section';
import {NavigationActionService} from '../../services/navigation-action.service';

@Component({
  selector: 'app-services-page',
  imports: [ServicesSectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-services-section
      (enquireService)="nav.goToEnquiry({plan: $event.plan, freeTrial: $event.plan === 'Free Trial' ? 'Yes' : 'No', personalTraining: $event.plan === 'Personal Training' ? 'Yes' : 'No', source: 'Service Enquiry — ' + $event.serviceName})"
    />
  `,
})
export class ServicesPage {
  readonly nav = inject(NavigationActionService);
}
