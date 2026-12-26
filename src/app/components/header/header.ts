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
  signal,
} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {BUSINESS_CONFIG} from '../../config/business.config';

export interface NavItem {
  label: string;
  path: string;
}

@Component({
  selector: 'app-header',
  imports: [MatIconModule, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'closeAllMenus()',
  },
})
export class HeaderComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly elementRef = inject(ElementRef<HTMLElement>);

  readonly joinClicked = output<void>();
  readonly mobileMenuOpen = signal(false);
  readonly moreMenuOpen = signal(false);
  readonly isScrolled = signal(false);

  readonly business = BUSINESS_CONFIG;

  /** Primary single-row desktop header links (clean, uncluttered style). */
  readonly primaryNavItems: NavItem[] = [
    {label: 'Home', path: '/'},
    {label: 'About', path: '/about'},
    {label: 'Services', path: '/services'},
    {label: 'Facilities', path: '/facilities'},
    {label: 'Trainers', path: '/trainers'},
    {label: 'Membership', path: '/membership'},
    {label: 'Gallery', path: '/gallery'},
    {label: 'Contact', path: '/contact'},
  ];

  /** Additional dedicated section pages tucked inside the clean "More" menu on desktop. */
  readonly moreNavItems: NavItem[] = [
    {label: "Women's Fitness", path: '/womens-fitness'},
    {label: 'Timings', path: '/timings'},
    {label: 'Why Choose Us', path: '/why-choose'},
    {label: 'Events', path: '/events'},
    {label: 'Videos', path: '/videos'},
    {label: 'Reviews', path: '/reviews'},
    {label: 'Free Trial', path: '/free-trial'},
    {label: 'FAQ', path: '/faq'},
  ];

  /** Full list for mobile & tablet drawer so every page stays one tap away. */
  readonly allNavItems: NavItem[] = [
    ...this.primaryNavItems,
    ...this.moreNavItems,
  ];

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      const onScroll = () => {
        this.isScrolled.set(window.scrollY > 18);
      };

      onScroll();
      window.addEventListener('scroll', onScroll, {passive: true});

      this.destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
      });
    });
  }

  onDocumentClick(event: MouseEvent): void {
    if (!this.moreMenuOpen()) {
      return;
    }
    const target = event.target as Node | null;
    if (target && !this.elementRef.nativeElement.contains(target)) {
      this.moreMenuOpen.set(false);
    }
  }

  toggleMoreMenu(): void {
    this.moreMenuOpen.update((v) => !v);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((v) => !v);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  closeAllMenus(): void {
    this.mobileMenuOpen.set(false);
    this.moreMenuOpen.set(false);
  }

  onJoinClick(): void {
    this.closeAllMenus();
    this.joinClicked.emit();
  }
}
