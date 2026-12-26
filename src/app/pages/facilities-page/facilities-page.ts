import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {FacilitiesSectionComponent} from '../../components/facilities-section/facilities-section';
import {NavigationActionService} from '../../services/navigation-action.service';

@Component({
  selector: 'app-facilities-page',
  imports: [FacilitiesSectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-facilities-section
      (openSectionRequest)="nav.handleFacilityAction($event)"
    />
  `,
})
export class FacilitiesPage {
  readonly nav = inject(NavigationActionService);
}
