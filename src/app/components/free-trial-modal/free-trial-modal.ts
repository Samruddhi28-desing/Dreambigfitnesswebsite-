import {DOCUMENT} from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  output,
} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatIconModule} from '@angular/material/icon';
import {buildWhatsAppUrl} from '../../config/business.config';
import {
  COUNTRY_PHONE_CODES,
  FITNESS_GOALS_OPTIONS,
  PREFERRED_TIMINGS,
} from '../../data/fitness.data';

@Component({
  selector: 'app-free-trial-modal',
  imports: [ReactiveFormsModule, MatIconModule],
  templateUrl: './free-trial-modal.html',
  styleUrl: './free-trial-modal.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FreeTrialModalComponent {
  private readonly fb = inject(FormBuilder);
  private readonly document = inject(DOCUMENT);

  readonly closed = output<void>();
  readonly switchToWhatsappEnquiry = output<void>();

  readonly countryCodes = COUNTRY_PHONE_CODES;
  readonly timingOptions = PREFERRED_TIMINGS;
  readonly goalOptions = FITNESS_GOALS_OPTIONS;

  readonly trialForm = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    countryCode: ['+91', [Validators.required]],
    mobileNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{7,15}$/)]],
    visitorEmail: ['', [Validators.email]],
    preferredTiming: ['Morning', [Validators.required]],
    preferredDate: [''],
    fitnessGoal: ['General Fitness', [Validators.required]],
    notes: ['', [Validators.maxLength(300)]],
  });

  hasError(controlName: keyof typeof this.trialForm.controls): boolean {
    const ctrl = this.trialForm.controls[controlName];
    return Boolean(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }

  close(): void {
    this.closed.emit();
  }

  useWhatsappInstead(): void {
    this.switchToWhatsappEnquiry.emit();
  }

  onSubmit(): void {
    if (this.trialForm.invalid) {
      this.trialForm.markAllAsTouched();
      return;
    }

    const val = this.trialForm.getRawValue();
    const fullPhone = `${val.countryCode} ${val.mobileNumber.trim()}`;
    const whatsappUrl = buildWhatsAppUrl(
      [
        'Hello Dream Big Fitness Team, I would like to book my 2-Day Free Trial:',
        `• Name: ${val.fullName.trim()}`,
        `• Mobile: ${fullPhone}`,
        val.visitorEmail.trim() ? `• Email: ${val.visitorEmail.trim()}` : '',
        `• Preferred Timing: ${val.preferredTiming}`,
        `• Preferred Start Date: ${val.preferredDate || 'Flexible'}`,
        `• Fitness Goal: ${val.fitnessGoal}`,
        val.notes.trim() ? `• Notes: ${val.notes.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    );

    // Start silent email request immediately before switching tabs/apps on mobile
    void fetch('/api/free-trial-notification', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      keepalive: true,
      body: JSON.stringify({
        ...val,
        mobileNumber: fullPhone,
      }),
    }).catch(() => {
      // Background dispatch failed silently; WhatsApp still opens
    });

    // Open customer's WhatsApp window synchronously on click so popups are never blocked
    this.triggerWhatsAppRedirect(whatsappUrl);

    this.trialForm.reset({
      fullName: '',
      countryCode: '+91',
      mobileNumber: '',
      visitorEmail: '',
      preferredTiming: 'Morning',
      preferredDate: '',
      fitnessGoal: 'General Fitness',
      notes: '',
    });
    this.closed.emit();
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
