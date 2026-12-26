import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {EnquiryContactComponent} from '../../components/enquiry-contact/enquiry-contact';
import {NavigationActionService} from '../../services/navigation-action.service';

@Component({
  selector: 'app-contact-page',
  imports: [EnquiryContactComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<app-enquiry-contact (openPrivacyPolicy)="nav.openPrivacyModal()" />`,
})
export class ContactPage {
  readonly nav = inject(NavigationActionService);
}
