import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {WomensFitnessComponent} from '../../components/womens-fitness/womens-fitness';
import {NavigationActionService} from '../../services/navigation-action.service';

@Component({
  selector: 'app-womens-fitness-page',
  imports: [WomensFitnessComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<app-womens-fitness (enquireWomenClicked)="enquireWomensFitness()" />`,
})
export class WomensFitnessPage {
  private readonly nav = inject(NavigationActionService);

  enquireWomensFitness(): void {
    this.nav.goToEnquiry({
      plan: 'Monthly',
      personalTraining: 'No',
      source: "Women's Fitness Enquiry",
    });
  }
}
