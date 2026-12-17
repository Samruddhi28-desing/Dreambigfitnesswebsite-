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
import {MatIconModule} from '@angular/material/icon';
import {animate, inView, scroll, stagger} from 'motion';
import {STAFF_PROFILES, StaffMember} from '../../data/fitness.data';

@Component({
  selector: 'app-team-section',
  imports: [MatIconModule],
  templateUrl: './team-section.html',
  styleUrl: './team-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeamSectionComponent {
  private readonly hostRef = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  readonly staff = STAFF_PROFILES;
  readonly teamGroupPhoto = '/assets/aistudio/team_4600d156.PNG';
  readonly selectedStaff = signal<StaffMember | null>(null);

  constructor() {
    afterNextRender(() => {
      if (
        !isPlatformBrowser(this.platformId) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }

      const root: HTMLElement = this.hostRef.nativeElement;
      const stopCallbacks: VoidFunction[] = [];

      // Scroll-linked parallax & depth on the Core Team group photo
      const coreFrame = root.querySelector<HTMLElement>('.team-core-frame');
      const coreImg = root.querySelector<HTMLElement>('.team-core-img');
      if (coreFrame && coreImg) {
        const stopCoreScroll = scroll(
          animate(coreImg, {
            scale: [1.08, 1.01],
            y: [-14, 14],
          }),
          {
            target: coreFrame,
            offset: ['start end', 'end start'],
          }
        );
        stopCallbacks.push(stopCoreScroll);

        const stopCoreReveal = inView(
          coreFrame,
          () => {
            animate(
              coreFrame,
              {opacity: [0.35, 1], y: [20, 0]},
              {duration: 0.65, ease: [0.22, 1, 0.36, 1]}
            );
          },
          {margin: '0px 0px -60px 0px'}
        );
        stopCallbacks.push(stopCoreReveal);
      }

      // Staggered portrait focus reveal for trainer & staff cards
      const grid = root.querySelector<HTMLElement>('.team-cards-grid');
      if (grid) {
        const stopPortraits = inView(
          grid,
          () => {
            const portraits = grid.querySelectorAll<HTMLElement>('.team-portrait-img');
            if (portraits.length > 0) {
              animate(
                portraits,
                {scale: [1.1, 1], opacity: [0.4, 1]},
                {
                  delay: stagger(0.06, {startDelay: 0.08}),
                  duration: 0.72,
                  ease: [0.22, 1, 0.36, 1],
                }
              );
            }

            const badges = grid.querySelectorAll<HTMLElement>('.team-avatar-badge');
            if (badges.length > 0) {
              animate(
                badges,
                {scale: [0.86, 1], opacity: [0.5, 1]},
                {
                  delay: stagger(0.04, {startDelay: 0.1}),
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }
              );
            }
          },
          {margin: '0px 0px -60px 0px'}
        );
        stopCallbacks.push(stopPortraits);
      }

      // Subtle scroll-linked staggered depth on trainer cards grid
      const portraitFrames = root.querySelectorAll<HTMLElement>('.team-portrait-frame');
      for (const frame of Array.from(portraitFrames)) {
        const img = frame.querySelector<HTMLElement>('.team-portrait-img');
        if (!img) {
          continue;
        }
        const stopImgScroll = scroll(
          animate(img, {
            y: [-8, 8],
          }),
          {
            target: frame,
            offset: ['start end', 'end start'],
          }
        );
        stopCallbacks.push(stopImgScroll);
      }

      this.destroyRef.onDestroy(() => {
        for (const stop of stopCallbacks) {
          stop();
        }
      });
    });
  }

  openProfile(member: StaffMember): void {
    this.selectedStaff.set(member);
  }

  closeProfile(): void {
    this.selectedStaff.set(null);
  }

  getInitials(name: string): string {
    return name
      .replace(/^Pa\.\s*/i, '')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('');
  }
}
