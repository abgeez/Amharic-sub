import { GOOGLE_APPS_SCRIPT_URL } from '../config/waitlistConfig';

export type SignupSource = 'website-waitlist';

export interface WaitlistSubmissionPayload {
  email: string;
  timestamp: string;
  source: SignupSource;
  consent: boolean;
  honeypot: string;
}

export interface WaitlistSubmissionResult {
  status: 'success' | 'duplicate' | 'error';
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates email format cleanly on the client before submitting.
 */
export function isValidEmail(email: string): boolean {
  const cleaned = email.trim();
  return cleaned.length > 3 && cleaned.length <= 254 && EMAIL_REGEX.test(cleaned);
}

/**
 * Submits a visitor's email directly to the configured Google Apps Script Web App endpoint.
 */
export async function submitToWaitlist(input: {
  email: string;
  consent: boolean;
  honeypot: string;
  source: SignupSource;
}): Promise<WaitlistSubmissionResult> {
  // 1. Honeypot check (silent rejection for automated spam bots)
  if (input.honeypot && input.honeypot.trim() !== '') {
    return {
      status: 'error',
      message: 'Submission could not be verified. Please refresh and try again.',
    };
  }

  // 2. Email format validation
  const normalizedEmail = input.email.trim().toLowerCase();
  if (!isValidEmail(normalizedEmail)) {
    return {
      status: 'error',
      message: 'Please enter a valid email address.',
    };
  }

  // 3. Consent validation
  if (!input.consent) {
    return {
      status: 'error',
      message: 'Please check the box to agree to receive the launch announcement.',
    };
  }

  const requestBody: WaitlistSubmissionPayload = {
    email: normalizedEmail,
    timestamp: new Date().toISOString(),
    source: input.source,
    consent: true,
    honeypot: input.honeypot,
  };

  try {
    const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(requestBody),
      redirect: 'follow',
    });

    if (!response.ok) {
      return {
        status: 'error',
        message: 'Could not complete registration right now. Please try again shortly.',
      };
    }

    const rawText = await response.text();
    let data: { status?: string; message?: string } | null = null;
    try {
      data = JSON.parse(rawText);
    } catch {
      data = null;
    }

    if (data && data.status === 'success') {
      return {
        status: 'success',
        message:
          data.message ||
          "You're on the list. We'll email you as soon as the ABGEEZ Premiere Pro plugin launches.",
      };
    }

    if (data && data.status === 'duplicate') {
      return {
        status: 'duplicate',
        message:
          data.message ||
          "This email is already on the waitlist. We'll notify you as soon as we launch.",
      };
    }

    if (data && data.status === 'error') {
      return {
        status: 'error',
        message:
          data.message ||
          'Registration could not be completed. Please try again.',
      };
    }

    // If the Google Apps Script returned a 200 OK plain text response without a status field
    if (response.ok && !rawText.includes('<!DOCTYPE html>')) {
      return {
        status: 'success',
        message:
          "You're on the list. We'll email you as soon as the ABGEEZ Premiere Pro plugin launches.",
      };
    }

    return {
      status: 'error',
      message: 'Registration could not be verified. Please try again in a moment.',
    };
  } catch {
    return {
      status: 'error',
      message:
        'Unable to reach the waitlist server. Please check your connection and try again.',
    };
  }
}
