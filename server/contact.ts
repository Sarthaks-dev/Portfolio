import process from 'node:process';

const CONTACT_RECIPIENT = 'sarthakmshr12@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface ContactSubmissionResult {
  status: number;
  payload: Record<string, unknown>;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function handleContactSubmission(
  rawBody: unknown
): Promise<ContactSubmissionResult> {
  try {
    const body =
      rawBody && typeof rawBody === 'object' ? (rawBody as Record<string, unknown>) : {};
    const { name, email, service, budget, message } = body;

    if (typeof name !== 'string' || !name.trim()) {
      return { status: 400, payload: { error: 'Name is required.' } };
    }
    const cleanName = name.trim();
    if (cleanName.length > 120) {
      return { status: 400, payload: { error: 'Name must be 120 characters or fewer.' } };
    }

    if (typeof email !== 'string') {
      return { status: 400, payload: { error: 'A valid email address is required.' } };
    }
    const cleanEmail = email.trim();
    if (
      !cleanEmail ||
      cleanEmail.length > 254 ||
      /[\r\n]/.test(cleanEmail) ||
      !EMAIL_REGEX.test(cleanEmail)
    ) {
      return { status: 400, payload: { error: 'A valid email address is required.' } };
    }

    if (typeof message !== 'string' || !message.trim()) {
      return {
        status: 400,
        payload: { error: 'Please share a brief summary of your project.' },
      };
    }
    const cleanMessage = message.trim();
    if (cleanMessage.length > 5000) {
      return { status: 400, payload: { error: 'Message must be 5000 characters or fewer.' } };
    }

    const cleanService =
      typeof service === 'string' && service.trim()
        ? service.trim().slice(0, 120)
        : undefined;
    const cleanBudget =
      typeof budget === 'string' && budget.trim()
        ? budget.trim().slice(0, 120)
        : undefined;

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    if (!resendApiKey || resendApiKey === 'MY_RESEND_API_KEY') {
      return {
        status: 503,
        payload: {
          error:
            'Email delivery is not configured right now. Please reach out directly at sarthakmshr12@gmail.com.',
        },
      };
    }

    const referenceId = `SRK-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const subjectName = cleanName.replace(/[\r\n]+/g, ' ');
    const fromAddress =
      process.env.RESEND_FROM_EMAIL?.trim() || 'Portfolio Contact <onboarding@resend.dev>';

    const textLines = [
      `New Portfolio Inquiry (${referenceId})`,
      '',
      `Name: ${cleanName}`,
      `Email: ${cleanEmail}`,
      ...(cleanService ? [`Service: ${cleanService}`] : []),
      ...(cleanBudget ? [`Budget: ${cleanBudget}`] : []),
      '',
      'Message:',
      cleanMessage,
    ];

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; color: #111827; line-height: 1.6; max-width: 600px;">
        <h2 style="margin: 0 0 12px;">Portfolio Inquiry — ${escapeHtml(subjectName)}</h2>
        <p style="margin: 0 0 16px; color: #4b5563; font-size: 13px;">Reference: ${escapeHtml(referenceId)}</p>
        <table style="border-collapse: collapse; width: 100%; margin-bottom: 16px;">
          <tr><td style="padding: 6px 0; font-weight: 600; width: 110px;">Name:</td><td>${escapeHtml(cleanName)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: 600;">Email:</td><td>${escapeHtml(cleanEmail)}</td></tr>
          ${cleanService ? `<tr><td style="padding: 6px 0; font-weight: 600;">Service:</td><td>${escapeHtml(cleanService)}</td></tr>` : ''}
          ${cleanBudget ? `<tr><td style="padding: 6px 0; font-weight: 600;">Budget:</td><td>${escapeHtml(cleanBudget)}</td></tr>` : ''}
        </table>
        <div style="padding: 14px; background: #f3f4f6; border-radius: 8px; white-space: pre-wrap;">${escapeHtml(cleanMessage)}</div>
      </div>
    `.trim();

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [CONTACT_RECIPIENT],
        reply_to: cleanEmail,
        subject: `Portfolio Inquiry — ${subjectName}`,
        text: textLines.join('\n'),
        html: htmlBody,
      }),
      signal: AbortSignal.timeout(15000),
    });

    if (!resendRes.ok) {
      console.error(`Resend email delivery failed with status ${resendRes.status}`);
      if (resendRes.status === 429) {
        return {
          status: 429,
          payload: { error: 'Too many messages sent right now. Please try again shortly.' },
        };
      }
      return {
        status: 502,
        payload: {
          error:
            'Unable to send your message right now. Please try again or email sarthakmshr12@gmail.com directly.',
        },
      };
    }

    return {
      status: 200,
      payload: {
        ok: true,
        referenceId,
        receivedAt: new Date().toISOString(),
        summary: {
          name: cleanName,
          email: cleanEmail,
          service: cleanService ?? 'General Inquiry',
          budget: cleanBudget ?? 'Custom Scope',
        },
      },
    };
  } catch (error) {
    console.error(
      'Contact submission error:',
      error instanceof Error ? error.name : 'UnknownError'
    );
    return {
      status: 502,
      payload: {
        error:
          'Unable to send your message right now. Please try again or email sarthakmshr12@gmail.com directly.',
      },
    };
  }
}
