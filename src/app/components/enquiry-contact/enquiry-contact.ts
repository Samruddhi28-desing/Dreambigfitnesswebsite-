import {DOCUMENT} from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  output,
} from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {MatIconModule} from '@angular/material/icon';
import {BUSINESS_CONFIG, buildWhatsAppUrl} from '../../config/business.config';
import {
  COUNTRY_PHONE_CODES,
  FITNESS_GOALS_OPTIONS,
  MEMBERSHIP_OPTIONS,
  PREFERRED_TIMINGS,
  REFERRAL_SOURCES,
} from '../../data/fitness.data';
import {EnquiryService} from '../../services/enquiry.service';

@Component({
  selector: 'app-enquiry-contact',
  imports: [ReactiveFormsModule, MatIconModule],
  templateUrl: './enquiry-contact.html',
  styleUrl: './enquiry-contact.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EnquiryContactComponent {
  private readonly fb = inject(FormBuilder);
  private readonly enquiryService = inject(EnquiryService);
  private readonly document = inject(DOCUMENT);

  readonly openPrivacyPolicy = output<void>();

  readonly business = BUSINESS_CONFIG;
  readonly countryCodes = COUNTRY_PHONE_CODES;
  readonly goals = FITNESS_GOALS_OPTIONS;
  readonly membershipOptions = MEMBERSHIP_OPTIONS;
  readonly timingOptions = PREFERRED_TIMINGS;
  readonly referralOptions = REFERRAL_SOURCES;
  readonly selectedSource = this.enquiryService.enquirySourcePrefill;

  readonly directWhatsAppUrl = buildWhatsAppUrl(
    'Hello Dream Big Fitness! I would like to visit and discuss membership options.'
  );

  readonly enquiryForm = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    countryCode: ['+91', [Validators.required]],
    mobileNumber: [
      '',
      [
        Validators.required,
        Validators.pattern(/^[0-9]{7,15}$/),
      ],
    ],
    age: [24, [Validators.required, Validators.min(12), Validators.max(95)]],
    gender: ['', [Validators.required]],
    fitnessGoal: ['Weight Loss', [Validators.required]],
    interestedMembershipPlan: ['Free Trial', [Validators.required]],
    preferredWorkoutTiming: ['Morning', [Validators.required]],
    interestedInPersonalTraining: ['No' as 'Yes' | 'No', [Validators.required]],
    interestedInFreeTrial: ['No' as 'Yes' | 'No', [Validators.required]],
    preferredJoiningDate: [''],
    referralSource: ['Google', [Validators.required]],
    additionalMessage: ['', [Validators.maxLength(500)]],
    privacyConsent: [false, [Validators.requiredTrue]],
  });

  constructor() {
    effect(() => {
      const plan = this.enquiryService.selectedPlanPrefill();
      const trial = this.enquiryService.freeTrialPrefill();
      const pt = this.enquiryService.personalTrainingPrefill();

      this.enquiryForm.patchValue({
        interestedMembershipPlan: plan,
        interestedInFreeTrial: trial,
        interestedInPersonalTraining: pt,
      });
    });
  }

  hasError(controlName: keyof typeof this.enquiryForm.controls): boolean {
    const ctrl = this.enquiryForm.controls[controlName];
    return Boolean(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }

  onSubmit(): void {
    if (this.enquiryForm.invalid) {
      this.enquiryForm.markAllAsTouched();
      return;
    }

    const raw = this.enquiryForm.getRawValue();
    const fullPhone = `${raw.countryCode} ${raw.mobileNumber.trim()}`;
    const payload = {
      ...raw,
      mobileNumber: fullPhone,
      age: Number(raw.age),
      enquirySource: this.selectedSource(),
    };

    const whatsappResult = this.enquiryService.submitToWhatsApp(payload);

    if (whatsappResult.status === 'ready_whatsapp') {
      // Start silent email request immediately before switching tabs/apps on mobile
      void this.enquiryService.sendSilentEmailNotification(payload);
    }

    // Open customer's WhatsApp window synchronously on click so popups are never blocked
    this.triggerWhatsAppRedirect(whatsappResult.whatsappUrl);
  }

  private triggerWhatsAppRedirect(url: string): void {
    const anchor = this.document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    this.document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  }
}
