export interface ContactSubmissionPayload {
  name: string;
  email: string;
  company: string;
  phone: string;
  interests: string[];
  message: string;
  website?: string;
}

export interface SubmitContactResult {
  ok: boolean;
  savedToSheets: boolean;
  error?: string;
}

function getEndpointUrl(): string {
  const fromEnv = import.meta.env.VITE_GOOGLE_SHEETS_WEBAPP_URL;
  if (typeof fromEnv === 'string' && fromEnv.trim().startsWith('https://')) {
    return fromEnv.trim();
  }
  return '';
}

export async function submitContactToSheets(
  payload: ContactSubmissionPayload
): Promise<SubmitContactResult> {
  const endpoint = getEndpointUrl();

  if (!endpoint || !endpoint.startsWith('https://')) {
    return {
      ok: false,
      savedToSheets: false,
      error:
        'Form submission endpoint is not configured. Please email hello@illimite.com directly.',
    };
  }

  const body = JSON.stringify({
    timestamp: new Date().toISOString(),
    name: payload.name.trim(),
    email: payload.email.trim(),
    company: payload.company.trim(),
    phone: payload.phone.trim(),
    interests: payload.interests,
    message: payload.message.trim(),
    website: payload.website ?? '',
    source: 'Illimite Pvt Ltd Website',
  });

  try {
    // Use text/plain to avoid CORS preflight failures on Google Apps Script Web Apps.
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body,
    });

    if (!response.ok) {
      return {
        ok: false,
        savedToSheets: false,
        error: 'Could not save your request right now. Please try again or email hello@illimite.com.',
      };
    }

    const text = (await response.text()).trim();
    if (!text) {
      return {
        ok: false,
        savedToSheets: false,
        error:
          'Received an empty response from the submission service. Please try again or email hello@illimite.com.',
      };
    }

    let parsed: { ok?: boolean; error?: string };
    try {
      parsed = JSON.parse(text) as { ok?: boolean; error?: string };
    } catch {
      // An HTML login page or unexpected text indicates a misconfigured Apps Script deployment.
      return {
        ok: false,
        savedToSheets: false,
        error:
          'Could not verify that your request was saved. Please try again or email hello@illimite.com.',
      };
    }

    if (parsed.ok !== true) {
      return {
        ok: false,
        savedToSheets: false,
        error:
          parsed.error ||
          'Could not save your request right now. Please try again.',
      };
    }

    return {
      ok: true,
      savedToSheets: true,
    };
  } catch {
    return {
      ok: false,
      savedToSheets: false,
      error:
        'Network error while sending your request. Please check your connection and try again.',
    };
  }
}
