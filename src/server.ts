import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import {join} from 'node:path';
import nodemailer from 'nodemailer';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

app.use(express.json({limit: '16kb'}));

interface FreeTrialNotificationBody {
  fullName?: unknown;
  mobileNumber?: unknown;
  visitorEmail?: unknown;
  preferredTiming?: unknown;
  preferredDate?: unknown;
  fitnessGoal?: unknown;
  notes?: unknown;
}

interface EnquiryNotificationBody {
  enquirySource?: unknown;
  fullName?: unknown;
  mobileNumber?: unknown;
  age?: unknown;
  gender?: unknown;
  fitnessGoal?: unknown;
  interestedMembershipPlan?: unknown;
  preferredWorkoutTiming?: unknown;
  interestedInPersonalTraining?: unknown;
  interestedInFreeTrial?: unknown;
  preferredJoiningDate?: unknown;
  referralSource?: unknown;
  additionalMessage?: unknown;
}

function sanitizeSingleLine(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLength);
}

function sanitizeMultiLine(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.trim().slice(0, maxLength);
}

function isValidPhoneNumber(phone: string): boolean {
  return /^(\+\d{1,4}[\s-]?)?\d{7,15}$/.test(phone);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 150;
}

async function dispatchSilentEmail(params: {
  subject: string;
  text: string;
  replyTo?: string;
}): Promise<
  | {ok: true; deliveryMethod: 'server_email'}
  | {ok: false; deliveryMethod: 'not_configured' | 'provider_error'; error: string}
> {
  const targetEmail =
    process.env['TRIAL_NOTIFICATION_EMAIL']?.trim() || 'dreambigfitness2022@gmail.com';
  const gmailUser = process.env['GMAIL_USER']?.trim() || targetEmail;
  const gmailAppPassword = (process.env['GMAIL_APP_PASSWORD'] ?? '').replace(/\s+/g, '').trim();
  const cleanSubject = params.subject.replace(/[\r\n]+/g, ' ');

  if (gmailAppPassword) {
    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: gmailUser,
          pass: gmailAppPassword,
        },
      });

      await transporter.sendMail({
        from: `Dream Big Fitness Website <${gmailUser}>`,
        to: targetEmail,
        replyTo: params.replyTo || undefined,
        subject: cleanSubject,
        text: params.text,
      });

      return {ok: true, deliveryMethod: 'server_email'};
    } catch (err) {
      console.error('Failed to dispatch email via Gmail SMTP:', err);
      return {
        ok: false,
        deliveryMethod: 'provider_error',
        error: 'Email service could not deliver right now. Please contact via WhatsApp.',
      };
    }
  }

  const resendApiKey = process.env['RESEND_API_KEY']?.trim() || '';
  const fromEmail =
    process.env['RESEND_FROM_EMAIL']?.trim() || 'Dream Big Fitness <onboarding@resend.dev>';

  if (!resendApiKey) {
    return {
      ok: false,
      deliveryMethod: 'not_configured',
      error: 'Please use WhatsApp below to send your details directly to Dream Big Fitness.',
    };
  }

  try {
    const emailResp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [targetEmail],
        reply_to: params.replyTo || undefined,
        subject: cleanSubject,
        text: params.text,
      }),
    });

    if (emailResp.ok) {
      return {ok: true, deliveryMethod: 'server_email'};
    }

    const errText = await emailResp.text().catch(() => '');
    console.error('Resend API rejected email:', emailResp.status, errText);
    return {
      ok: false,
      deliveryMethod: 'provider_error',
      error: 'Email service could not deliver right now. Please contact via WhatsApp.',
    };
  } catch (err) {
    console.error('Failed to dispatch email via Resend:', err);
    return {
      ok: false,
      deliveryMethod: 'provider_error',
      error: 'Unable to reach email service right now. Please contact via WhatsApp.',
    };
  }
}

app.post('/api/free-trial-notification', async (req, res) => {
  const body = (req.body ?? {}) as FreeTrialNotificationBody;
  const fullName = sanitizeSingleLine(body.fullName, 100);
  const mobileNumber = sanitizeSingleLine(body.mobileNumber, 20);
  const visitorEmail = sanitizeSingleLine(body.visitorEmail, 150);
  const preferredTiming = sanitizeSingleLine(body.preferredTiming, 80);
  const preferredDate = sanitizeSingleLine(body.preferredDate, 40);
  const fitnessGoal = sanitizeSingleLine(body.fitnessGoal, 80);
  const notes = sanitizeMultiLine(body.notes, 300);

  if (fullName.length < 2) {
    res.status(400).json({ok: false, error: 'Please provide a valid full name.'});
    return;
  }

  if (!isValidPhoneNumber(mobileNumber)) {
    res.status(400).json({ok: false, error: 'Please provide a valid phone number with country code.'});
    return;
  }

  if (visitorEmail && !isValidEmail(visitorEmail)) {
    res.status(400).json({ok: false, error: 'Please provide a valid email address.'});
    return;
  }

  const subject = `2-Day Free Trial Request — ${fullName} (${mobileNumber})`;
  const textBody = [
    'New 2-Day Free Trial Booking Notification — Dream Big Fitness',
    '',
    `Name: ${fullName}`,
    `Mobile Number: ${mobileNumber}`,
    `Visitor Email: ${visitorEmail || 'Not provided'}`,
    `Preferred Workout Timing: ${preferredTiming || 'Flexible'}`,
    `Preferred Start Date: ${preferredDate || 'Flexible'}`,
    `Fitness Goal: ${fitnessGoal || 'General Fitness'}`,
    notes ? `Notes: ${notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const result = await dispatchSilentEmail({
    subject,
    text: textBody,
    replyTo: visitorEmail || undefined,
  });

  res.json(result);
});

app.post('/api/enquiry-notification', async (req, res) => {
  const body = (req.body ?? {}) as EnquiryNotificationBody;
  const enquirySource =
    sanitizeSingleLine(body.enquirySource, 120) || 'Customer Enquiry Form';
  const fullName = sanitizeSingleLine(body.fullName, 100);
  const mobileNumber = sanitizeSingleLine(body.mobileNumber, 20);
  const ageNum = Number(body.age);
  const gender = sanitizeSingleLine(body.gender, 30);
  const fitnessGoal = sanitizeSingleLine(body.fitnessGoal, 80);
  const interestedMembershipPlan = sanitizeSingleLine(body.interestedMembershipPlan, 80);
  const preferredWorkoutTiming = sanitizeSingleLine(body.preferredWorkoutTiming, 80);
  const interestedInPersonalTraining =
    body.interestedInPersonalTraining === 'Yes' ? 'Yes' : 'No';
  const interestedInFreeTrial =
    body.interestedInFreeTrial === 'Yes' ? 'Yes' : 'No';
  const preferredJoiningDate = sanitizeSingleLine(body.preferredJoiningDate, 40);
  const referralSource = sanitizeSingleLine(body.referralSource, 80);
  const additionalMessage = sanitizeMultiLine(body.additionalMessage, 500);

  if (fullName.length < 2) {
    res.status(400).json({ok: false, error: 'Please provide a valid full name.'});
    return;
  }

  if (!isValidPhoneNumber(mobileNumber)) {
    res.status(400).json({ok: false, error: 'Please provide a valid phone number with country code.'});
    return;
  }

  if (!Number.isFinite(ageNum) || ageNum < 12 || ageNum > 95) {
    res.status(400).json({ok: false, error: 'Please provide a valid age between 12 and 95.'});
    return;
  }

  if (!gender) {
    res.status(400).json({ok: false, error: 'Please select gender.'});
    return;
  }

  const subject = `New ${enquirySource} — ${fullName} (${mobileNumber})`;
  const textBody = [
    `New Customer Enquiry — Dream Big Fitness`,
    `Source / Action Clicked: ${enquirySource}`,
    '',
    `Full Name: ${fullName}`,
    `Mobile Number: ${mobileNumber}`,
    `Age / Gender: ${ageNum} / ${gender}`,
    `Fitness Goal: ${fitnessGoal || 'Not specified'}`,
    `Interested Membership Plan: ${interestedMembershipPlan || 'Not specified'}`,
    `Preferred Workout Timing: ${preferredWorkoutTiming || 'Flexible'}`,
    `Personal Training Interest: ${interestedInPersonalTraining}`,
    `2-Day Free Trial Interest: ${interestedInFreeTrial}`,
    `Preferred Joining Date: ${preferredJoiningDate || 'Flexible'}`,
    `How They Heard About Us: ${referralSource || 'Not specified'}`,
    additionalMessage ? `Additional Message: ${additionalMessage}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const result = await dispatchSilentEmail({
    subject,
    text: textBody,
  });

  res.json(result);
});

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

/**
 * Start the server if this module is the main entry point, or it is ran via PM2.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
