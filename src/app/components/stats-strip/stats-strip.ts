import {isPlatformBrowser} from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import {animate, inView, stagger} from 'motion';
import {BUSINESS_CONFIG} from '../../config/business.config';
import {GYM_STATS, HighlightStat} from '../../data/fitness.data';

@Component({
  selector: 'app-stats-strip',
  imports: [],
  templateUrl: './stats-strip.html',
  styleUrl: './stats-strip.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatsStripComponent {
  private readonly hostRef = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  readonly stats: HighlightStat[] = GYM_STATS;
  readonly reviewDate = BUSINESS_CONFIG.googleReviews.asOfDate;
  readonly animatedValues = signal<Record<string, string>>({});

  constructor() {
    afterNextRender(() => {
      if (
        !isPlatformBrowser(this.platformId) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }

      const sectionEl = this.hostRef.nativeElement.querySelector('section');
      if (!sectionEl) {
        return;
      }

      const stopInView = inView(
        sectionEl,
        () => {
          const cards = sectionEl.querySelectorAll('.stat-card');
          if (cards.length > 0) {
            animate(
              cards,
              {opacity: [0.25, 1], y: [18, 0]},
              {
                delay: stagger(0.035),
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }
            );
          }

          for (const stat of this.stats) {
            if (stat.numericTarget === undefined) {
              continue;
            }
            const target = stat.numericTarget;
            const suffix = stat.suffix ?? '';
            const isYear = stat.id === 'est';

            animate(0, target, {
              duration: 1.15,
              ease: 'easeOut',
              onUpdate: (latest: number) => {
                const rounded = Math.round(latest);
                const formatted = isYear
                  ? String(rounded)
                  : rounded.toLocaleString('en-US') + suffix;
                this.animatedValues.update((prev) => ({
                  ...prev,
                  [stat.id]: formatted,
                }));
              },
            });
          }
        },
        {margin: '0px 0px -60px 0px'}
      );

      this.destroyRef.onDestroy(() => {
        stopInView();
      });
    });
  }

  getStatDisplay(stat: HighlightStat): string {
    return this.animatedValues()[stat.id] ?? stat.value;
  }
}
