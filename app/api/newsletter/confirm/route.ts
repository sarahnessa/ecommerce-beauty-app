import { NextResponse } from 'next/server';

interface NewsletterRequestBody {
  email?: unknown;
}

const emailJsEndpoint = 'https://api.emailjs.com/api/v1.0/email/send';
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const siteUrl = 'https://ecommerce-beauty-app.vercel.app/';

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return entities[character];
  });
}

function createNewsletterContent(email: string) {
  const subject = 'You’re on the list — Daze & Dewy';
  const safeEmail = escapeHtml(email);
  const demoNotice =
    'Daze & Dewy is a portfolio/demo storefront and this is a simulated confirmation email. No real newsletter subscription has been registered or scheduled.';
  const footerColumns = [
    {
      heading: 'SHOP',
      links: [
        ['New', `${siteUrl}/#new`],
        ['Skincare', `${siteUrl}/#category:Skincare`],
        ['Makeup', `${siteUrl}/#category:Makeup`],
        ['Bath & Body', `${siteUrl}/#category:Bath%20%26%20Body`],
        ['Candles', `${siteUrl}/#category:Candles`],
        ['Tools', `${siteUrl}/#category:Tools`],
      ],
    },
    {
      heading: 'DAZE & DEWY',
      links: [
        ['Our story', `${siteUrl}/#about`],
        ['Visit us', `${siteUrl}/#contact`],
        ['Contact', `${siteUrl}/#contact`],
        ['Blog', `${siteUrl}/#blog`],
      ],
    },
    {
      heading: 'FOLLOW',
      links: [
        ['Instagram', 'https://www.instagram.com/'],
        ['Pinterest', 'https://www.pinterest.com/'],
        ['TikTok', 'https://www.tiktok.com/'],
      ],
    },
  ] satisfies Array<{
    heading: string;
    links: Array<[label: string, url: string]>;
  }>;
  const footerColumnsHtml = footerColumns
    .map(
      (column) => `
        <td class="newsletter-footer-column" width="33.33%" valign="top" style="width:33.33%;padding:8px 12px;text-align:left">
          <p style="margin:0 0 10px;color:#2b1e4d;font-size:14px;font-weight:900;letter-spacing:0.16em">${escapeHtml(column.heading)}</p>
          ${column.links
            .map(
              ([label, url]) =>
                `<p style="margin:0 0 7px;font-size:13px;line-height:1.45"><a href="${escapeHtml(url)}" style="color:#2b1e4d;text-decoration:none">${escapeHtml(label)}</a></p>`
            )
            .join('')}
        </td>`
    )
    .join('');
  const footerColumnsText = footerColumns
    .map(
      (column) =>
        `${column.heading}\n${column.links
          .map(([label, url]) => `${label}: ${url}`)
          .join('\n')}`
    )
    .join('\n\n');
  const skinSchoolUrl = `${siteUrl}/#contact`;
  const colorPlayUrl = `${siteUrl}/#contact`;
  const productUrl = `${siteUrl}/#product:1`;
  const productImageUrl = `${siteUrl}/products/skincare.png`;

  const html = `
<style type="text/css">
  a.newsletter-email-link,
  a.newsletter-email-link:visited,
  a[x-apple-data-detectors] {
    color:#c60036 !important;
    text-decoration:none !important;
  }
  @media only screen and (max-width:620px) {
    .newsletter-email-gutter { padding:20px 10px !important; }
    .newsletter-stack-column { display:block !important; width:100% !important; box-sizing:border-box !important; }
    .newsletter-footer-column { display:block !important; width:100% !important; box-sizing:border-box !important; text-align:center !important; }
    .newsletter-feature-art { padding:22px 18px 0 !important; }
    .newsletter-feature-copy { padding:12px 22px 24px !important; }
  }
</style>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f1ebe4" style="width:100%;margin:0;background:#f1ebe4;color:#2b1e4d;font-family:Arial,Helvetica,sans-serif">
  <tr>
    <td class="newsletter-email-gutter" align="center" style="padding:36px 16px">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;border:1px solid #dfd2c3;border-radius:24px;background:#faf6f0;overflow:hidden">
        <tr>
          <td align="center" bgcolor="#ffbdb4" style="padding:30px 26px 32px;background:#ffbdb4;border-radius:24px 24px 0 0">
            <p style="margin:0 0 12px;color:#c60036;font-size:11px;font-weight:700;letter-spacing:0.2em;line-height:1.4">NOTES FROM DAZE &amp; DEWY</p>
            <h1 style="margin:0;color:#2b1e4d;font-family:Georgia,'Times New Roman',serif;font-size:32px;font-weight:600;line-height:1.2">Beautiful things,<br />thoughtfully shared.</h1>
            <p style="margin:15px 0 0;color:#2b1e4d;font-size:14px;line-height:1.65">New arrivals, rituals, and studio happenings—sent occasionally. This confirmation was sent to <a class="newsletter-email-link" href="mailto:${safeEmail}" style="color:#c60036 !important;text-decoration:none !important"><font color="#c60036" style="color:#c60036 !important"><strong style="color:#c60036 !important;text-decoration:none !important">${safeEmail}</strong></font></a>.</p>
          </td>
        </tr>
        <tr>
          <td style="padding:28px 22px 12px">
            <p style="margin:0 0 7px;color:#be204f;font-size:10px;font-weight:700;letter-spacing:0.16em;line-height:1.5">IN SAVANNAH · STUDIO DATES COMING SOON</p>
            <h2 style="margin:0 0 14px;color:#2b1e4d;font-family:Georgia,'Times New Roman',serif;font-size:25px;font-weight:600;line-height:1.25">Gather with us</h2>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td width="100%" valign="top" style="width:100%;padding:0 0 12px">
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffd05a" style="width:100%;border-radius:18px;background:#ffd05a">
                    <tr><td style="padding:20px 18px 22px;color:#372600">
                      <p style="margin:0 0 10px;color:#8b4a00;font-size:10px;font-weight:700;letter-spacing:0.16em">01 / SKIN</p>
                      <h3 style="margin:0 0 8px;color:#372600;font-family:Georgia,'Times New Roman',serif;font-size:20px;font-weight:600;line-height:1.25">Sunday Skin School</h3>
                      <p style="margin:0 0 15px;color:#493816;font-size:13px;line-height:1.6">A relaxed studio session for swapping routine notes, exploring textures, and finding a few steps that feel good to come back to.</p>
                      <a href="${escapeHtml(skinSchoolUrl)}" style="color:#6f2b00;font-size:12px;font-weight:700;line-height:1.5;text-decoration:underline">Ask about the next date →</a>
                    </td></tr>
                  </table>
                </td>
              </tr>
              <tr>
                <td width="100%" valign="top" style="width:100%;padding:0 0 14px">
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#46c6d7" style="width:100%;border-radius:18px;background:#46c6d7">
                    <tr><td style="padding:20px 18px 22px;color:#122c65">
                      <p style="margin:0 0 10px;color:#122c65;font-size:10px;font-weight:700;letter-spacing:0.16em">02 / COLOR</p>
                      <h3 style="margin:0 0 8px;color:#122c65;font-family:Georgia,'Times New Roman',serif;font-size:20px;font-weight:600;line-height:1.25">Color Play at the Studio</h3>
                      <p style="margin:0 0 15px;color:#122c65;font-size:13px;line-height:1.6">Drop into a playful makeup try-on, experiment with a new shade, and leave room for happy accidents.</p>
                      <a href="${escapeHtml(colorPlayUrl)}" style="color:#122c65;font-size:12px;font-weight:700;line-height:1.5;text-decoration:underline">Ask about the next date →</a>
                    </td></tr>
                  </table>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:4px 22px 28px">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#bcacdd" style="width:100%;border-radius:20px;background:#bcacdd">
              <tr>
                <td class="newsletter-stack-column newsletter-feature-art" width="34%" align="center" valign="middle" bgcolor="#bcacdd" style="width:34%;padding:20px 8px 20px 18px;background:#bcacdd;border-radius:20px 0 0 20px">
                  <img src="${escapeHtml(productImageUrl)}" width="150" alt="Illustration of a Daily Cloud Cream jar" style="display:block;width:150px;max-width:100%;height:auto;border:0;border-radius:16px;background:#f1ebe4;color:#2b1e4d;font-size:12px;text-align:center" />
                </td>
                <td class="newsletter-stack-column newsletter-feature-copy" width="66%" valign="middle" style="width:66%;padding:22px 22px 22px 12px;color:#2b1e4d">
                  <p style="margin:0 0 5px;color:#493574;font-size:9px;font-weight:700;letter-spacing:0.14em;line-height:1.5">A PRODUCT WE KEEP CLOSE</p>
                  <h2 style="margin:0 0 9px;color:#2b1e4d;font-family:Georgia,'Times New Roman',serif;font-size:22px;font-weight:600;line-height:1.25">A softer start with Daily Cloud Cream</h2>
                  <p style="margin:0 0 14px;color:#34284b;font-size:13px;line-height:1.6">Good everyday care doesn't need a complicated routine. We picked Daily Cloud Cream for the comforting feel and easy place it finds in a morning or evening ritual.</p>
                  <a href="${escapeHtml(productUrl)}" style="color:#2b1e4d;font-size:12px;font-weight:700;line-height:1.5;text-decoration:underline">Meet the product →</a>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td bgcolor="#e4def0" style="padding:18px 16px 16px;background:#e4def0;border-top:1px solid #bcacdd">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>${footerColumnsHtml}</tr></table>
          </td>
        </tr>
        <tr>
          <td bgcolor="#e4def0" style="padding:0 20px 22px;background:#e4def0;border-radius:0 0 24px 24px">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f1ebe4" style="width:100%;border:1px solid #bcacdd;border-radius:14px;background:#f1ebe4">
              <tr><td style="padding:14px 16px;color:#2b1e4d;font-size:11px;font-weight:700;line-height:1.6"><strong>${escapeHtml(demoNotice)}</strong></td></tr>
            </table>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`.trim();

  const text = `${subject}

NOTES FROM DAZE & DEWY
Beautiful things, thoughtfully shared.
New arrivals, rituals, and studio happenings—sent occasionally. This confirmation was sent to ${email}.

IN SAVANNAH · STUDIO DATES COMING SOON
GATHER WITH US

01 / SKIN — Sunday Skin School
A relaxed studio session for swapping routine notes, exploring textures, and finding a few steps that feel good to come back to.
Ask about the next date → ${skinSchoolUrl}

02 / COLOR — Color Play at the Studio
Drop into a playful makeup try-on, experiment with a new shade, and leave room for happy accidents.
Ask about the next date → ${colorPlayUrl}

A PRODUCT WE KEEP CLOSE / THE EVERYDAY EDIT
A softer start with Daily Cloud Cream
Good everyday care doesn't need a complicated routine. We picked Daily Cloud Cream for the comforting feel and easy place it finds in a morning or evening ritual.
Meet the product → ${productUrl}

${footerColumnsText}

**${demoNotice}**`;

  return { subject, html, text };
}

export async function POST(request: Request) {
  let body: NewsletterRequestBody;
  try {
    body = (await request.json()) as NewsletterRequestBody;
  } catch {
    return NextResponse.json(
      { error: 'Invalid request payload.' },
      { status: 400 }
    );
  }

  const email = typeof body.email === 'string' ? body.email.trim() : '';
  if (!emailPattern.test(email)) {
    return NextResponse.json(
      { error: 'Enter a valid email address and try again.' },
      { status: 400 }
    );
  }

  const serviceId = process.env.EMAILJS_SERVICE_ID;
  const templateId = process.env.EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.EMAILJS_PUBLIC_KEY;
  const privateKey = process.env.EMAILJS_PRIVATE_KEY;

  if (!serviceId || !templateId || !publicKey) {
    if (process.env.NODE_ENV === 'development') {
      return NextResponse.json({ mode: 'demo' });
    }
    return NextResponse.json(
      { error: 'Newsletter email is not configured. Please try again later.' },
      { status: 503 }
    );
  }

  const content = createNewsletterContent(email);
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15_000);

  try {
    const response = await fetch(emailJsEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        ...(privateKey ? { accessToken: privateKey } : {}),
        template_params: {
          to_email: email,
          subject: content.subject,
          html_body: content.html,
          message: content.text,
        },
      }),
    });

    if (!response.ok) {
      if (process.env.NODE_ENV === 'development') {
        const details = await response.text().catch(() => '');
        console.error('[newsletter] EmailJS failed:', response.status, details);
      }
      return NextResponse.json(
        {
          error: 'We couldn’t send your confirmation email. Please try again.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ mode: 'sent' });
  } catch (error) {
    if (controller.signal.aborted) {
      return NextResponse.json(
        {
          error:
            'EmailJS did not respond within 15 seconds. Please check your connection and try again.',
        },
        { status: 504 }
      );
    }
    if (process.env.NODE_ENV === 'development') {
      console.error('[newsletter] EmailJS fetch failed:', error);
    }
    return NextResponse.json(
      { error: 'Could not reach EmailJS. Please try again later.' },
      { status: 502 }
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
