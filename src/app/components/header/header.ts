import {DOCUMENT, isPlatformBrowser} from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  output,
  signal,
} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {scroll} from 'motion';
import {BUSINESS_CONFIG} from '../../config/business.config';

export interface NavItem {
  label: string;
  href: string;
}

@Component({
  selector: 'app-header',
  imports: [MatIconModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  readonly joinClicked = output<void>();
  readonly mobileMenuOpen = signal(false);
  readonly isScrolled = signal(false);
  readonly activeHref = signal('#home');

  readonly business = BUSINESS_CONFIG;
  readonly navItems: NavItem[] = [
    {label: 'Home', href: '#home'},
    {label: 'About Us', href: '#about'},
    {label: 'Services', href: '#services'},
    {label: 'Facilities', href: '#facilities'},
    {label: 'Trainers', href: '#team'},
    {label: 'Membership', href: '#membership'},
    {label: 'Events', href: '#events'},
    {label: 'Gallery', href: '#gallery'},
    {label: 'Contact', href: '#contact'},
  ];

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      const progressBar = this.document.getElementById('site-scroll-progress');
      let stopScrollTrack: VoidFunction | undefined;

      if (progressBar && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        stopScrollTrack = scroll((progress: number) => {
          progressBar.style.transform = `scaleX(${progress})`;
        });
      }

      const sectionIds = this.navItems.map((item) => item.href.slice(1));

      const onScroll = () => {
        const y = window.scrollY;
        this.isScrolled.set(y > 18);

        let currentHref = '#home';
        const scrollAnchor = y + 140;
        for (const id of sectionIds) {
          const el = this.document.getElementById(id);
          if (el && el.offsetTop <= scrollAnchor) {
            currentHref = `#${id}`;
          }
        }
        if (this.activeHref() !== currentHref) {
          this.activeHref.set(currentHref);
        }
      };

      onScroll();
      window.addEventListener('scroll', onScroll, {passive: true});

      this.destroyRef.onDestroy(() => {
        stopScrollTrack?.();
        window.removeEventListener('scroll', onScroll);
      });
    });
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((v) => !v);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  onJoinClick(): void {
    this.closeMobileMenu();
    this.joinClicked.emit();
  }
}
