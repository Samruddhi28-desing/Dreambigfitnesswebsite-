import {Injectable, inject, signal} from '@angular/core';
import {Router} from '@angular/router';
import {FacilityActionRequest} from '../components/facilities-section/facilities-section';
import {EnquiryService} from './enquiry.service';

@Injectable({
  providedIn: 'root',
})
export class NavigationActionService {
  private readonly router = inject(Router);
  private readonly enquiryService = inject(EnquiryService);

  readonly isFreeTrialModalOpen = signal(false);
  readonly legalModalTrigger = signal<'privacy' | 'terms' | null>(null);

  openFreeTrial(): void {
    this.isFreeTrialModalOpen.set(true);
  }

  closeFreeTrial(): void {
    this.isFreeTrialModalOpen.set(false);
  }

  openPrivacyModal(): void {
    this.legalModalTrigger.set('privacy');
  }

  clearLegalModal(): void {
    this.legalModalTrigger.set(null);
  }

  goToJoinNow(): void {
    this.enquiryService.setPrefill({source: 'Join Now CTA'});
    void this.router.navigate(['/membership']);
  }

  goToEnquiry(options: {
    plan?: string;
    freeTrial?: 'Yes' | 'No';
    personalTraining?: 'Yes' | 'No';
    source?: string;
  }): void {
    this.enquiryService.setPrefill(options);
    void this.router.navigate(['/contact'], {fragment: 'enquiry'});
  }

  switchFreeTrialToEnquiry(): void {
    this.closeFreeTrial();
    this.goToEnquiry({
      plan: 'Free Trial',
      freeTrial: 'Yes',
      personalTraining: 'No',
      source: '2-Day Free Trial (Enquiry Form)',
    });
  }

  goToGallery(category = 'All'): void {
    void this.router.navigate(['/gallery'], {
      queryParams: category && category !== 'All' ? {category} : {},
    });
  }

  handleFacilityAction(action: FacilityActionRequest): void {
    switch (action.type) {
      case 'gallery':
        this.goToGallery(action.galleryCategory ?? 'All');
        break;
      case 'trial':
        this.openFreeTrial();
        break;
      case 'enquiry':
        this.goToEnquiry({
          plan: action.enquiryPlan,
          freeTrial: action.enquiryPlan === 'Free Trial' ? 'Yes' : 'No',
          source: action.source ?? 'Facility Enquiry',
        });
        break;
      case 'scroll': {
        const target = action.targetId;
        if (target === 'team') {
          void this.router.navigate(['/trainers']);
        } else if (target === 'events') {
          void this.router.navigate(['/events']);
        } else if (target === 'timings') {
          void this.router.navigate(['/timings']);
        } else if (target === 'why-choose') {
          void this.router.navigate(['/why-choose']);
        } else if (target === 'womens-fitness') {
          void this.router.navigate(['/womens-fitness']);
        } else if (target === 'video-gallery') {
          void this.router.navigate(['/videos']);
        } else if (target === 'reviews') {
          void this.router.navigate(['/reviews']);
        } else if (target === 'free-trial') {
          void this.router.navigate(['/free-trial']);
        } else if (target === 'services') {
          void this.router.navigate(['/services']);
        } else if (target === 'coming-soon') {
          void this.router.navigate(['/facilities'], {fragment: 'coming-soon'});
        } else {
          void this.router.navigate(['/']);
        }
        break;
      }
    }
  }
}
