interface NewsletterConfirmationInput {
  email: string;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendNewsletterConfirmation({
  email,
}: NewsletterConfirmationInput): Promise<{ mode: 'sent' | 'demo' }> {
  const normalizedEmail = email.trim();
  if (!emailPattern.test(normalizedEmail)) {
    throw new Error('Enter a valid email address and try again.');
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 15_000);

  try {
    const response = await fetch('/api/newsletter/confirm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({ email: normalizedEmail }),
    });

    const payload = (await response.json().catch(() => ({}))) as {
      mode?: 'sent' | 'demo';
      error?: string;
    };

    if (!response.ok) {
      throw new Error(
        payload.error ||
          'Newsletter email is not configured. Please try again later.'
      );
    }

    return { mode: payload.mode === 'demo' ? 'demo' : 'sent' };
  } catch (error) {
    if (controller.signal.aborted) {
      throw new Error(
        'EmailJS did not respond within 15 seconds. Please check your connection and try again.'
      );
    }
    throw error;
  } finally {
    window.clearTimeout(timeoutId);
  }
}
