import {ChangeDetectionStrategy, Component} from '@angular/core';
import {GallerySectionComponent} from '../../components/gallery-section/gallery-section';

@Component({
  selector: 'app-videos-page',
  imports: [GallerySectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<app-gallery-section section="videos" />`,
})
export class VideosPage {}
