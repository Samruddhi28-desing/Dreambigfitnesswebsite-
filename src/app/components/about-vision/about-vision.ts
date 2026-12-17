import {isPlatformBrowser} from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {animate, scroll} from 'motion';
import {CORE_VALUES, MISSION_POINTS, VISION_TEXT} from '../../data/fitness.data';

@Component({
  selector: 'app-about-vision',
  imports: [MatIconModule],
  templateUrl: './about-vision.html',
  styleUrl: './about-vision.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutVisionComponent {
  private readonly hostRef = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  readonly visionText = VISION_TEXT;
  readonly missionPoints = MISSION_POINTS;
  readonly coreValues = CORE_VALUES;
  readonly aboutImage = '/assets/aistudio/office_eda78155.PNG';

  constructor() {
    afterNextRender(() => {
      if (
        !isPlatformBrowser(this.platformId) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }

      const root = this.hostRef.nativeElement;
      const frame = root.querySelector('.about-photo-frame');
      const img = root.querySelector('.about-photo-img');

      if (!frame || !img) {
        return;
      }

      const stopScroll = scroll(
        animate(img, {
          scale: [1.08, 1.01],
          y: [-16, 16],
        }),
        {
          target: frame,
          offset: ['start end', 'end start'],
        }
      );

      this.destroyRef.onDestroy(() => {
        stopScroll();
      });
    });
  }
}
