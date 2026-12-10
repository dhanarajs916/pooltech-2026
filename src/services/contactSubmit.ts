export interface PoolInquiryPayload {
  formType: 'Home Quick Callback' | 'Contact Page Inquiry';
  name: string;
  phone: string;
  region: 'Oman' | 'India';
  service?: string;
  email?: string;
  company?: string;
  siteNote?: string;
  message?: string;
  website?: string; // Honeypot field (must remain empty for human users)
}

export interface SubmissionResult {
  ok: boolean;
  channel?: 'php' | 'formsubmit';
  activationRequired?: boolean;
  refId?: string;
  error?: string;
}

const TARGET_EMAIL = 'dhanarajsmailbox@gmail.com';
const FORMSUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${TARGET_EMAIL}`;

function generateEnquiryRef(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const rand = String(Math.floor(1000 + Math.random() * 9000));
  return `PT-${yyyy}${mm}${dd}-${rand}`;
}

export async function submitPoolInquiry(
  payload: PoolInquiryPayload
): Promise<SubmissionResult> {
  const refId = generateEnquiryRef();

  // Honeypot short-circuit for automated bots
  if (payload.website?.trim()) {
    return { ok: true, refId };
  }

  const serviceLabel = payload.service?.trim() || 'General Consultation';

  // 1. Attempt cPanel PHP mail handler (sends themed HTML emailer to admin)
  try {
    const phpRes = await fetch('./send-mail.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ ...payload, refId }),
    });

    const contentType = phpRes.headers.get('content-type') ?? '';
    if (phpRes.ok && contentType.includes('application/json')) {
      const json = (await phpRes.json()) as { ok?: boolean; refId?: string };
      if (json.ok) {
        return {
          ok: true,
          channel: 'php',
          refId: json.refId || refId,
        };
      }
    }
  } catch {
    // Fall through cleanly to static HTTPS relay when PHP is not running (e.g. Vite preview)
  }

  // 2. Fallback / Static Host Relay via FormSubmit.co (works in browser preview & static hosts)
  const subject = `PoolTech ${payload.formType}: ${serviceLabel} (${payload.region}) [${refId}]`;

  const formSubmitBody: Record<string, string> = {
    _subject: subject,
    _template: 'table',
    _captcha: 'false',
    Reference_ID: refId,
    Source_Form: payload.formType,
    Preferred_Region: payload.region,
    Service_Topic: serviceLabel,
    name: payload.name.trim(),
    Phone_or_WhatsApp: payload.phone.trim(),
  };

  if (payload.email?.trim()) {
    formSubmitBody.email = payload.email.trim();
    formSubmitBody._replyto = payload.email.trim();
  }
  if (payload.company?.trim()) {
    formSubmitBody.Company = payload.company.trim();
  }
  if (payload.siteNote?.trim()) {
    formSubmitBody.City_and_Preferred_Call_Time = payload.siteNote.trim();
  }
  if (payload.message?.trim()) {
    formSubmitBody.message = payload.message.trim();
  }

  try {
    const res = await fetch(FORMSUBMIT_AJAX_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(formSubmitBody),
    });

    const data = (await res.json()) as {
      success?: boolean | string;
      message?: string;
    };

    const isSuccess = data.success === true || data.success === 'true';
    if (res.ok && isSuccess) {
      const msg = (data.message ?? '').toLowerCase();
      return {
        ok: true,
        channel: 'formsubmit',
        activationRequired: msg.includes('confirm') || msg.includes('activate'),
        refId,
      };
    }

    return {
      ok: false,
      error:
        data.message ||
        'Could not deliver your request right now. Please call us directly.',
    };
  } catch {
    return {
      ok: false,
      error:
        'Network error while sending your request. Please check your connection or call +968 9764 3424 / +91 977 816 4809.',
    };
  }
}
