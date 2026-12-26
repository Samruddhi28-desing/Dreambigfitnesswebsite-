import {DOCUMENT, isPlatformBrowser} from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {RouterLink} from '@angular/router';
import {BUSINESS_CONFIG, buildWhatsAppUrl} from '../../config/business.config';
import {FITNESS_SERVICES} from '../../data/fitness.data';

@Component({
  selector: 'app-faq-footer',
  imports: [MatIconModule, RouterLink],
  templateUrl: './faq-footer.html',
  styleUrl: './faq-footer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FaqFooterComponent {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  readonly externalModalRequest = input<'privacy' | 'terms' | null>(null);
  readonly clearExternalModal = output<void>();

  readonly topServices = FITNESS_SERVICES.slice(0, 8);
  readonly business = BUSINESS_CONFIG;
  readonly activeInfoModal = signal<'privacy' | 'terms' | null>(null);
  readonly showBackToTop = signal(false);

  readonly floatingWhatsappUrl = buildWhatsAppUrl(
    'Hello Dream Big Fitness! I have a question regarding gym membership / 2-Day Free Trial.'
  );

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      const onScroll = () => {
        this.showBackToTop.set(window.scrollY > 520);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, {passive: true});

      this.destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
      });
    });
  }

  scrollToTop(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.document.documentElement.scrollTo({
      top: 0,
      behavior: reduced ? 'auto' : 'smooth',
    });
  }

  openModal(kind: 'privacy' | 'terms'): void {
    this.activeInfoModal.set(kind);
  }

  closeModal(): void {
    this.activeInfoModal.set(null);
    this.clearExternalModal.emit();
  }

  get currentModal(): 'privacy' | 'terms' | null {
    return this.activeInfoModal() ?? this.externalModalRequest();
  }
}
