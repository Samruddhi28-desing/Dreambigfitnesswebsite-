import {DOCUMENT, isPlatformBrowser} from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import {animate, inView, scroll, stagger} from 'motion';
import {AboutVisionComponent} from './components/about-vision/about-vision';
import {EnquiryContactComponent} from './components/enquiry-contact/enquiry-contact';
import {
  FacilitiesSectionComponent,
  FacilityActionRequest,
} from './components/facilities-section/facilities-section';
import {FaqFooterComponent} from './components/faq-footer/faq-footer';
import {FreeTrialModalComponent} from './components/free-trial-modal/free-trial-modal';
import {GallerySectionComponent} from './components/gallery-section/gallery-section';
import {HeaderComponent} from './components/header/header';
import {HeroComponent} from './components/hero/hero';
import {MembershipSectionComponent} from './components/membership-section/membership-section';
import {ReviewsTrialComponent} from './components/reviews-trial/reviews-trial';
import {ServicesSectionComponent} from './components/services-section/services-section';
import {StatsStripComponent} from './components/stats-strip/stats-strip';
import {TeamSectionComponent} from './components/team-section/team-section';
import {TimingsEventsComponent} from './components/timings-events/timings-events';
import {WomensFitnessComponent} from './components/womens-fitness/womens-fitness';
import {EnquiryService} from './services/enquiry.service';

@Component({
  selector: 'app-root',
  imports: [
    HeaderComponent,
    HeroComponent,
    StatsStripComponent,
    AboutVisionComponent,
    ServicesSectionComponent,
    FacilitiesSectionComponent,
    WomensFitnessComponent,
    MembershipSectionComponent,
    TeamSectionComponent,
    TimingsEventsComponent,
    ReviewsTrialComponent,
    GallerySectionComponent,
    EnquiryContactComponent,
    FaqFooterComponent,
    FreeTrialModalComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly enquiryService = inject(EnquiryService);

  readonly galleryCategoryTrigger = signal<{category: string; seq: number} | null>(null);
  readonly legalModalTrigger = signal<'privacy' | 'terms' | null>(null);
  readonly isFreeTrialModalOpen = signal(false);

  constructor() {
    afterNextRender(() => {
      if (
        !isPlatformBrowser(this.platformId) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }

      const sections = Array.from(
        this.document.querySelectorAll('main section')
      ).slice(2); // Hero and StatsStrip already manage their own specialized entrances

      const stopCallbacks: VoidFunction[] = [];

      for (const section of sections) {
        const stop = inView(
          section,
          () => {
            const headings = section.querySelectorAll('h2, h3');
            if (headings.length > 0) {
              animate(
                headings,
                {opacity: [0.3, 1], y: [16, 0]},
                {
                  delay: stagger(0.05, {startDelay: 0.02}),
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }
              );
            }

            const rules = section.querySelectorAll('.accent-rule');
            if (rules.length > 0) {
              animate(
                rules,
                {scaleX: [0, 1], opacity: [0.4, 1]},
                {
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }
              );
            }

            const cards = section.querySelectorAll(
              'article, .value-card, .facility-row, .service-card, .plan-card, .team-card'
            );
            if (cards.length > 0) {
              const targetCards = Array.from(cards).slice(0, 18);
              animate(
                targetCards,
                {opacity: [0.25, 1], y: [20, 0]},
                {
                  delay: stagger(0.04, {startDelay: 0.05}),
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }
              );
            }

            const listItems = section.querySelectorAll('ul > li, ol > li');
            if (listItems.length > 0) {
              animate(
                Array.from(listItems).slice(0, 20),
                {opacity: [0.45, 1], x: [-8, 0]},
                {
                  delay: stagger(0.025, {startDelay: 0.08}),
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }
              );
            }

            const icons = section.querySelectorAll('.icon-pop, .service-card span.inline-flex');
            if (icons.length > 0) {
              animate(
                Array.from(icons).slice(0, 18),
                {scale: [0.85, 1]},
                {
                  delay: stagger(0.03, {startDelay: 0.1}),
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }
              );
            }
          },
          {margin: '0px 0px -70px 0px'}
        );
        stopCallbacks.push(stop);
      }

      // Scroll-linked subtle depth parallax for featured callouts
      const parallaxTargets = this.document.querySelectorAll(
        '#womens-fitness > div > div, #free-trial > div > div'
      );
      for (const box of Array.from(parallaxTargets)) {
        const stopScrollBox = scroll(
          animate(box, {
            y: [12, -12],
          }),
          {
            target: box,
            offset: ['start end', 'end start'],
          }
        );
        stopCallbacks.push(stopScrollBox);
      }

      this.destroyRef.onDestroy(() => {
        for (const stop of stopCallbacks) {
          stop();
        }
      });
    });
  }

  scrollToSection(sectionId: string): void {
    const target = this.document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }

  handleBookFreeTrial(): void {
    this.isFreeTrialModalOpen.set(true);
  }

  closeFreeTrialModal(): void {
    this.isFreeTrialModalOpen.set(false);
  }

  switchFreeTrialToWhatsapp(): void {
    this.isFreeTrialModalOpen.set(false);
    this.enquiryService.setPrefill({
      plan: 'Free Trial',
      freeTrial: 'Yes',
      personalTraining: 'No',
      source: '2-Day Free Trial (Enquiry Form)',
    });
    this.scrollToSection('enquiry');
  }

  handleJoinNow(): void {
    this.enquiryService.setPrefill({
      source: 'Join Now CTA',
    });
    this.scrollToSection('membership');
  }

  handlePlanEnquiry(selection: {
    plan: string;
    personalTraining?: 'Yes' | 'No';
    source?: string;
  }): void {
    const label = selection.source ?? `${selection.plan} Enquiry`;
    this.enquiryService.setPrefill({
      plan: selection.plan,
      freeTrial: selection.plan === 'Free Trial' ? 'Yes' : 'No',
      personalTraining:
        selection.personalTraining ?? (selection.plan === 'Personal Training' ? 'Yes' : 'No'),
      source: label,
    });
    this.scrollToSection('enquiry');
  }

  handleServiceEnquiry(selection: {plan: string; serviceName: string}): void {
    const label = `Service Enquiry — ${selection.serviceName}`;
    this.enquiryService.setPrefill({
      plan: selection.plan,
      freeTrial: selection.plan === 'Free Trial' ? 'Yes' : 'No',
      personalTraining: selection.plan === 'Personal Training' ? 'Yes' : 'No',
      source: label,
    });
    this.scrollToSection('enquiry');
  }

  handleViewTransformations(): void {
    this.galleryCategoryTrigger.update((prev) => ({
      category: 'All',
      seq: (prev?.seq ?? 0) + 1,
    }));
    this.scrollToSection('gallery');
  }

  handleFacilityAction(action: FacilityActionRequest): void {
    switch (action.type) {
      case 'gallery':
        this.galleryCategoryTrigger.update((prev) => ({
          category: action.galleryCategory ?? 'All',
          seq: (prev?.seq ?? 0) + 1,
        }));
        this.scrollToSection('gallery');
        break;
      case 'trial':
        this.handleBookFreeTrial();
        break;
      case 'enquiry':
        this.enquiryService.setPrefill({
          plan: action.enquiryPlan,
          freeTrial: action.enquiryPlan === 'Free Trial' ? 'Yes' : 'No',
          source: action.source ?? 'Facility Enquiry',
        });
        this.scrollToSection('enquiry');
        break;
      case 'scroll':
        if (action.targetId) {
          this.scrollToSection(action.targetId);
        }
        break;
    }
  }

  openPrivacyModal(): void {
    this.legalModalTrigger.set('privacy');
  }

  clearLegalModal(): void {
    this.legalModalTrigger.set(null);
  }
}
