import {ChangeDetectionStrategy, Component, output} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {WOMENS_FITNESS_HIGHLIGHTS} from '../../data/fitness.data';

@Component({
  selector: 'app-womens-fitness',
  imports: [MatIconModule],
  templateUrl: './womens-fitness.html',
  styleUrl: './womens-fitness.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WomensFitnessComponent {
  readonly enquireWomenClicked = output<void>();

  readonly highlights = WOMENS_FITNESS_HIGHLIGHTS;
}
