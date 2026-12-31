import {
  SITE_CONFIG,
  buildMailtoUrl,
  hasConfiguredFormEndpoint,
  isPlaceholderValue,
} from '@/config/site-config';

export interface FormSubmitResult {
  mode: 'submitted' | 'fallback';
  message: string;
  mailtoHref: string;
}

export async function submitInquiry(params: {
  recipientEmail: string;
  subject: string;
  fields: Record<string, string>;
  bodyText: string;
}): Promise<FormSubmitResult> {
  const mailtoHref = buildMailtoUrl(
    params.recipientEmail,
    params.subject,
    params.bodyText
  );

  if (!hasConfiguredFormEndpoint()) {
    return {
      mode: 'fallback',
      message:
        'Live form webhook is not yet wired on this static build. Your structured inquiry is ready below—click to open your email client or send via WhatsApp Desk.',
      mailtoHref,
    };
  }

  try {
    const endpoint =
      !isPlaceholderValue(SITE_CONFIG.formEndpoint) &&
      /^https?:\/\//i.test(SITE_CONFIG.formEndpoint)
        ? SITE_CONFIG.formEndpoint
        : 'https://api.web3forms.com/submit';

    const payload: Record<string, string> = {
      subject: params.subject,
      ...params.fields,
    };

    if (
      endpoint.includes('web3forms.com') &&
      !isPlaceholderValue(SITE_CONFIG.web3formsAccessKey)
    ) {
      payload.access_key = SITE_CONFIG.web3formsAccessKey;
    }

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    return {
      mode: 'submitted',
      message:
        'Thank you—your inquiry has been transmitted. Expect a written response within 1 business day.',
      mailtoHref,
    };
  } catch {
    return {
      mode: 'fallback',
      message:
        'Direct submission could not reach the endpoint right now. Use the pre-filled email or WhatsApp Desk link below to send your request instantly.',
      mailtoHref,
    };
  }
}
