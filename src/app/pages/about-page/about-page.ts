import {ChangeDetectionStrategy, Component} from '@angular/core';
import {AboutVisionComponent} from '../../components/about-vision/about-vision';

@Component({
  selector: 'app-about-page',
  imports: [AboutVisionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<app-about-vision />`,
})
export class AboutPage {}
