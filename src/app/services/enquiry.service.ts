import {Injectable, signal} from '@angular/core';
import {buildWhatsAppUrl} from '../config/business.config';

export interface CustomerEnquiryPayload {
  enquirySource?: string;
  fullName: string;
  mobileNumber: string;
  age: number;
  gender: string;
  fitnessGoal: string;
  interestedMembershipPlan: string;
  preferredWorkoutTiming: string;
  interestedInPersonalTraining: 'Yes' | 'No';
  interestedInFreeTrial: 'Yes' | 'No';
  preferredJoiningDate: string;
  referralSource: string;
  additionalMessage: string;
  privacyConsent: boolean;
}

export interface SilentEmailDispatchResult {
  ok: boolean;
  deliveryMethod: 'server_email' | 'not_configured' | 'provider_error';
  error?: string;
}

export interface EnquirySubmissionResult {
  status: 'ready_whatsapp' | 'duplicate_blocked';
  message: string;
  whatsappUrl: string;
  formattedSummary: string;
}

@Injectable({
  providedIn: 'root',
})
export class EnquiryService {
  readonly lastSubmittedSignature = signal<{signature: string; timestamp: number} | null>(null);
  readonly selectedPlanPrefill = signal<string>('Free Trial');
  readonly freeTrialPrefill = signal<'Yes' | 'No'>('No');
  readonly personalTrainingPrefill = signal<'Yes' | 'No'>('No');
  readonly enquirySourcePrefill = signal<string>('Customer Enquiry Form');

  setPrefill(options: {
    plan?: string;
    freeTrial?: 'Yes' | 'No';
    personalTraining?: 'Yes' | 'No';
    source?: string;
  }): void {
    if (options.plan) {
      this.selectedPlanPrefill.set(options.plan);
    }
    if (options.freeTrial) {
      this.freeTrialPrefill.set(options.freeTrial);
    }
    if (options.personalTraining) {
      this.personalTrainingPrefill.set(options.personalTraining);
    }
    if (options.source) {
      this.enquirySourcePrefill.set(options.source);
    }
  }

  private createSignature(payload: CustomerEnquiryPayload): string {
    return [
      payload.mobileNumber.trim(),
      payload.interestedMembershipPlan,
      payload.fitnessGoal,
      payload.preferredWorkoutTiming,
      payload.interestedInPersonalTraining,
      payload.interestedInFreeTrial,
      payload.preferredJoiningDate,
      payload.additionalMessage.trim(),
    ].join('|');
  }

  formatWhatsAppEnquiryMessage(payload: CustomerEnquiryPayload): string {
    return [
      `Hello Dream Big Fitness Team,`,
      `I would like to submit an enquiry (${payload.enquirySource || 'Customer Enquiry Form'}):`,
      `• Name: ${payload.fullName.trim()}`,
      `• Mobile: ${payload.mobileNumber.trim()}`,
      `• Age / Gender: ${payload.age} / ${payload.gender}`,
      `• Fitness Goal: ${payload.fitnessGoal}`,
      `• Interested Plan: ${payload.interestedMembershipPlan}`,
      `• Preferred Timing: ${payload.preferredWorkoutTiming}`,
      `• Personal Training: ${payload.interestedInPersonalTraining}`,
      `• 2-Day Free Trial: ${payload.interestedInFreeTrial}`,
      `• Preferred Joining Date: ${payload.preferredJoiningDate || 'Flexible'}`,
      `• How I Heard About You: ${payload.referralSource}`,
      payload.additionalMessage.trim() ? `• Message: ${payload.additionalMessage.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  }

  async sendSilentEmailNotification(
    payload: CustomerEnquiryPayload
  ): Promise<SilentEmailDispatchResult> {
    try {
      const response = await fetch('/api/enquiry-notification', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        keepalive: true,
        body: JSON.stringify({
          ...payload,
          enquirySource: payload.enquirySource || this.enquirySourcePrefill(),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as Partial<SilentEmailDispatchResult>;
      if (!response.ok) {
        return {
          ok: false,
          deliveryMethod: 'provider_error',
          error: data.error || 'Could not validate enquiry details.',
        };
      }

      return {
        ok: Boolean(data.ok),
        deliveryMethod: data.deliveryMethod ?? (data.ok ? 'server_email' : 'provider_error'),
        error: data.error,
      };
    } catch {
      return {
        ok: false,
        deliveryMethod: 'provider_error',
        error: 'Unable to reach notification server. Please use WhatsApp below.',
      };
    }
  }

  submitToWhatsApp(payload: CustomerEnquiryPayload): EnquirySubmissionResult {
    const formattedSummary = this.formatWhatsAppEnquiryMessage(payload);
    const whatsappUrl = buildWhatsAppUrl(formattedSummary);
    const signature = this.createSignature(payload);
    const now = Date.now();
    const last = this.lastSubmittedSignature();

    if (last && last.signature === signature && now - last.timestamp < 5000) {
      return {
        status: 'duplicate_blocked',
        message:
          'You already submitted this enquiry moments ago. You can still message us directly on WhatsApp below if needed.',
        whatsappUrl,
        formattedSummary,
      };
    }

    this.lastSubmittedSignature.set({signature, timestamp: now});

    return {
      status: 'ready_whatsapp',
      message:
        'Your enquiry details are saved and formatted below. You can also send a quick copy on WhatsApp anytime.',
      whatsappUrl,
      formattedSummary,
    };
  }
}
