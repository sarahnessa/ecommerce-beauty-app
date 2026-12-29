import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { sendNewsletterConfirmation } from './newsletterConfirmationEmail';

describe('sendNewsletterConfirmation', () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubEnv('NEXT_PUBLIC_EMAILJS_SERVICE_ID', 'service-test');
    vi.stubEnv('NEXT_PUBLIC_EMAILJS_TEMPLATE_ID', 'template-test');
    vi.stubEnv('NEXT_PUBLIC_EMAILJS_PUBLIC_KEY', 'public-test');
    fetchMock.mockResolvedValue({ ok: true });
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it('sends the expanded copy through the configured EmailJS template', async () => {
    const result = await sendNewsletterConfirmation({
      email: 'reader&notes@example.com',
    });

    expect(result).toEqual({ mode: 'sent' });
    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.emailjs.com/api/v1.0/email/send',
      expect.objectContaining({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: expect.any(AbortSignal),
      })
    );

    const requestOptions = fetchMock.mock.calls[0]?.[1] as RequestInit;
    const payload = JSON.parse(String(requestOptions.body)) as {
      service_id: string;
      template_id: string;
      user_id: string;
      template_params: {
        to_email: string;
        subject: string;
        html_body: string;
        message: string;
      };
    };

    expect(payload.service_id).toBe('service-test');
    expect(payload.template_id).toBe('template-test');
    expect(payload.user_id).toBe('public-test');
    expect(payload.template_params.to_email).toBe('reader&notes@example.com');
    expect(payload.template_params.subject).toBe(
      'You’re on the list — Daze & Dewy'
    );
    expect(payload.template_params.html_body).toContain(
      'reader&amp;notes@example.com'
    );
    expect(payload.template_params.html_body).toContain(
      'mailto:reader&amp;notes@example.com'
    );
    expect(payload.template_params.html_body).toContain(
      'color:#c60036 !important'
    );
    expect(payload.template_params.html_body).toContain('Sunday Skin School');
    expect(payload.template_params.html_body).toContain(
      'Color Play at the Studio'
    );
    expect(payload.template_params.html_body).toContain(
      'A softer start with Daily Cloud Cream'
    );
    expect(payload.template_params.html_body).not.toContain('Little lessons');
    expect(payload.template_params.message).toContain(
      '**Daze & Dewy is a portfolio/demo storefront'
    );
  });

  it('rejects invalid addresses before contacting EmailJS', async () => {
    await expect(
      sendNewsletterConfirmation({ email: 'not-an-email' })
    ).rejects.toThrow('Enter a valid email address and try again.');
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
