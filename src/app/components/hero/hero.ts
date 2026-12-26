import {isPlatformBrowser} from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  output,
} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {RouterLink} from '@angular/router';
import {animate, scroll, stagger} from 'motion';
import {BUSINESS_CONFIG, buildWhatsAppUrl} from '../../config/business.config';

@Component({
  selector: 'app-hero',
  imports: [MatIconModule, RouterLink],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent {
  private readonly hostRef = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  readonly bookTrialClicked = output<void>();
  readonly joinNowClicked = output<void>();

  readonly business = BUSINESS_CONFIG;
  readonly whatsappUrl = buildWhatsAppUrl(
    'Hello Dream Big Fitness! I would like to know more about memberships and book a 2-Day Free Trial.'
  );
  readonly heroMainImage = '/assets/aistudio/machin_3_6b5ab4fd.PNG';
  readonly heroSecondaryImage = '/assets/aistudio/office_eda78155.PNG';

  constructor() {
    afterNextRender(() => {
      if (
        !isPlatformBrowser(this.platformId) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }

      const root = this.hostRef.nativeElement;
      const heroSection = root.querySelector('#home');
      const staggerItems = root.querySelectorAll('.hero-stagger');
      const mediaFrame = root.querySelector('.hero-media-frame');
      const heroImg = root.querySelector('.hero-main-img');
      const ambientGlows = root.querySelectorAll('.hero-ambient-ember, .hero-ambient-cyan');

      if (staggerItems.length > 0) {
        animate(
          staggerItems,
          {opacity: [0.2, 1], y: [20, 0]},
          {
            delay: stagger(0.075),
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
          }
        );
      }

      if (mediaFrame) {
        animate(
          mediaFrame,
          {opacity: [0.4, 1], scale: [1.03, 1], y: [12, 0]},
          {
            duration: 0.85,
            ease: [0.22, 1, 0.36, 1],
          }
        );
      }

      const stopCallbacks: VoidFunction[] = [];

      if (heroSection && heroImg) {
        const stopHeroParallax = scroll(
          animate(heroImg, {
            y: [0, 32],
            scale: [1.02, 1.08],
          }),
          {
            target: heroSection,
            offset: ['start start', 'end start'],
          }
        );
        stopCallbacks.push(stopHeroParallax);
      }

      if (heroSection && ambientGlows.length > 0) {
        const stopGlowScroll = scroll(
          animate(ambientGlows, {
            y: [0, -36],
          }),
          {
            target: heroSection,
            offset: ['start start', 'end start'],
          }
        );
        stopCallbacks.push(stopGlowScroll);
      }

      this.destroyRef.onDestroy(() => {
        for (const stop of stopCallbacks) {
          stop();
        }
      });
    });
  }
}
