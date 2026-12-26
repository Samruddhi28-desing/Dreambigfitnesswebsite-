import {ChangeDetectionStrategy, Component} from '@angular/core';
import {TeamSectionComponent} from '../../components/team-section/team-section';

@Component({
  selector: 'app-trainers-page',
  imports: [TeamSectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<app-team-section />`,
})
export class TrainersPage {}
