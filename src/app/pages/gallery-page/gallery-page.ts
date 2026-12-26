import {ChangeDetectionStrategy, Component, computed, inject} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {ActivatedRoute} from '@angular/router';
import {GallerySectionComponent} from '../../components/gallery-section/gallery-section';

@Component({
  selector: 'app-gallery-page',
  imports: [GallerySectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-gallery-section
      section="photos"
      [externalCategoryRequest]="categoryRequest()"
    />
  `,
})
export class GalleryPage {
  private readonly route = inject(ActivatedRoute);
  private readonly queryParams = toSignal(this.route.queryParamMap);
  private seqCounter = 0;

  readonly categoryRequest = computed(() => {
    const category = this.queryParams()?.get('category');
    if (!category) {
      return null;
    }
    this.seqCounter += 1;
    return {category, seq: this.seqCounter};
  });
}
