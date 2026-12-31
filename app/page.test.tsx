import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { sendNewsletterConfirmationMock } = vi.hoisted(() => ({
  sendNewsletterConfirmationMock: vi.fn(),
}));

vi.mock('./services/newsletterConfirmationEmail', () => ({
  sendNewsletterConfirmation: sendNewsletterConfirmationMock,
}));

import App from './page';

class ImmediateIntersectionObserver implements IntersectionObserver {
  readonly root: Element | Document | null = null;
  readonly rootMargin: string;
  readonly thresholds: number[];

  constructor(
    private readonly callback: IntersectionObserverCallback,
    options?: IntersectionObserverInit
  ) {
    this.rootMargin = options?.rootMargin ?? '0px';
    this.thresholds = Array.isArray(options?.threshold)
      ? options.threshold
      : [options?.threshold ?? 0];
  }

  observe(target: Element) {
    this.callback(
      [
        {
          target,
          isIntersecting: true,
          intersectionRatio: 1,
        } as IntersectionObserverEntry,
      ],
      this
    );
  }

  disconnect() {}
  unobserve() {}
  takeRecords() {
    return [];
  }
}

describe('password gate accessibility and interaction', () => {
  beforeEach(() => {
    vi.stubEnv('NEXT_PUBLIC_VERCEL_ENV', 'preview');
    vi.stubEnv('NEXT_PUBLIC_PREVIEW_PASSWORD', 'test-preview-password');
    window.sessionStorage.clear();
    window.location.hash = '';
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllEnvs();
  });

  it('renders a named password field without an initial error', async () => {
    render(<App />);

    const passwordInput = await screen.findByLabelText('Password');

    expect(passwordInput.getAttribute('type')).toBe('password');
    expect(passwordInput.getAttribute('aria-invalid')).toBeNull();
    expect(passwordInput.getAttribute('aria-describedby')).toBeNull();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('announces an invalid password and clears the error when edited', async () => {
    const user = userEvent.setup();
    render(<App />);

    const passwordInput = await screen.findByLabelText('Password');
    await user.type(passwordInput, 'wrong-password');
    await user.keyboard('{Enter}');

    const error = await screen.findByRole('alert');
    expect(error.textContent).toContain(
      'Incorrect password. Please try again.'
    );
    expect(passwordInput.getAttribute('aria-invalid')).toBe('true');
    expect(passwordInput.getAttribute('aria-describedby')).toBe(error.id);

    await user.type(passwordInput, 'a');

    await waitFor(() => {
      expect(screen.queryByRole('alert')).toBeNull();
      expect(passwordInput.getAttribute('aria-invalid')).toBeNull();
      expect(passwordInput.getAttribute('aria-describedby')).toBeNull();
    });
  });

  it('protects a direct hash route until the configured password is entered', async () => {
    const user = userEvent.setup();
    window.location.hash = '#contact';
    render(<App />);

    const passwordInput = await screen.findByLabelText('Password');
    expect(
      screen.queryByRole('heading', { name: "Let's talk beauty." })
    ).toBeNull();

    await user.type(passwordInput, 'test-preview-password');
    await user.keyboard('{Enter}');

    expect(
      await screen.findByRole('heading', { name: "Let's talk beauty." })
    ).toBeTruthy();
  });
});

describe('storefront accessibility and keyboard interactions', () => {
  beforeEach(() => {
    vi.stubEnv('NEXT_PUBLIC_VERCEL_ENV', 'preview');
    vi.stubEnv('NEXT_PUBLIC_PREVIEW_PASSWORD', 'test-preview-password');
    window.sessionStorage.setItem('site_unlocked', 'true');
    window.localStorage.clear();
    window.location.hash = '';
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    window.location.hash = '';
  });

  it('renders native headings and safe external links', async () => {
    render(<App />);

    expect(await screen.findByRole('heading', { level: 1 })).toBeTruthy();
    expect(
      screen.getByRole('link', { name: 'Instagram' }).getAttribute('rel')
    ).toContain('noopener');
  });

  it('shows Tools in the shop category navigation and filters its products', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('link', { name: 'Shop' }));
    expect(
      await screen.findByRole('heading', { name: 'All beauty' })
    ).toBeTruthy();

    const toolsLinks = screen.getAllByRole('link', { name: 'Tools' });
    expect(toolsLinks.length).toBeGreaterThanOrEqual(2);
    await user.click(toolsLinks[0]);

    expect(await screen.findByRole('heading', { name: 'Tools' })).toBeTruthy();
    expect(
      screen.getByRole('heading', { name: 'Smooth Stone Tool' })
    ).toBeTruthy();
    expect(
      screen.queryByRole('heading', { name: 'Daily Cloud Cream' })
    ).toBeNull();
  });

  it('filters by concern, keeps filters in the URL, and resets empty results', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('link', { name: 'Shop' }));
    await screen.findByRole('heading', { name: 'All beauty' });

    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Filter by skin concern' }),
      'Tension'
    );
    expect(
      await screen.findByRole('heading', { name: 'Smooth Stone Tool' })
    ).toBeTruthy();
    expect(new URLSearchParams(window.location.search).get('concern')).toBe(
      'Tension'
    );

    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Filter by category' }),
      'Makeup'
    );
    expect(await screen.findByRole('status')).toBeTruthy();
    await user.click(
      within(screen.getByRole('status')).getByRole('button', {
        name: 'Reset filters',
      })
    );
    expect(
      await screen.findByRole('heading', { name: 'Daily Cloud Cream' })
    ).toBeTruthy();
    expect(window.location.search).toBe('');
  });

  it('supports keyboard selection in search suggestions', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(await screen.findByRole('button', { name: 'Search' }));
    const search = screen.getByRole('combobox', { name: 'Search products' });
    await user.type(search, 'daily');
    expect(
      screen.getByRole('listbox', { name: 'Matching products' })
    ).toBeTruthy();

    await user.keyboard('{ArrowDown}');
    expect(search.getAttribute('aria-activedescendant')).toBe(
      'search-suggestion-0'
    );
    await user.keyboard('{Enter}');

    expect(
      await screen.findByRole('heading', { name: 'Search results' })
    ).toBeTruthy();
    expect(screen.getByText('Results for “Daily Cloud Cream”')).toBeTruthy();
  });

  it('announces empty search and cart states', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(await screen.findByRole('button', { name: 'Search' }));
    const search = screen.getByRole('combobox', { name: 'Search products' });
    await user.type(search, 'no-such-product');
    expect(screen.getByRole('status').textContent).toBe('No matching products');

    await user.keyboard('{Escape}');
    await user.click(await screen.findByRole('button', { name: 'Open bag' }));
    expect(await screen.findByText('Your bag is waiting.')).toBeTruthy();
  });

  it('renders two matching groups for the continuous Home marquee', async () => {
    render(<App />);

    const marquee = await screen.findByRole('region', { name: 'Our values' });
    expect(marquee.querySelectorAll('.marquee-group')).toHaveLength(2);
  });

  it('shows featured scroll arrows at the correct scroll boundaries', async () => {
    render(<App />);

    const productName = await screen.findByRole('heading', {
      name: 'Daily Cloud Cream',
    });
    const scroller = productName.closest('.featured-scroller');
    expect(scroller).toBeTruthy();
    if (!(scroller instanceof HTMLElement)) throw new Error('Missing scroller');

    Object.defineProperty(scroller, 'clientWidth', {
      configurable: true,
      value: 400,
    });
    Object.defineProperty(scroller, 'scrollWidth', {
      configurable: true,
      value: 1200,
    });
    fireEvent.resize(window);

    const leftArrowName = 'Scroll back to earlier featured products';
    const rightArrowName = 'Scroll to more featured products';
    expect(screen.queryByRole('button', { name: leftArrowName })).toBeNull();
    expect(screen.getByRole('button', { name: rightArrowName })).toBeTruthy();

    scroller.scrollLeft = 120;
    fireEvent.scroll(scroller);
    expect(screen.getByRole('button', { name: leftArrowName })).toBeTruthy();

    scroller.scrollLeft = 0;
    fireEvent.scroll(scroller);
    expect(screen.queryByRole('button', { name: leftArrowName })).toBeNull();

    scroller.scrollLeft = 800;
    fireEvent.scroll(scroller);
    expect(screen.queryByRole('button', { name: rightArrowName })).toBeNull();
  });

  it('dismisses the cart with its named semantic overlay button', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(await screen.findByRole('button', { name: 'Open bag' }));
    const dismissButton = screen.getByRole('button', {
      name: 'Close shopping bag',
    });
    expect(dismissButton.className).toContain('visible');

    await user.click(dismissButton);
    expect(dismissButton.className).not.toContain('visible');
  });

  it('updates the current route after a popstate event', async () => {
    render(<App />);
    expect(await screen.findByRole('heading', { level: 1 })).toBeTruthy();

    act(() => {
      window.history.pushState(null, '', '#contact');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });

    expect(
      await screen.findByRole('heading', { name: "Let's talk beauty." })
    ).toBeTruthy();
  });

  it('reveals the Our Story bubbles and decorative lines when they enter view', async () => {
    vi.stubGlobal('IntersectionObserver', ImmediateIntersectionObserver);
    window.location.hash = '#about';
    render(<App />);

    await screen.findByText('This is Daze & Dewy');

    expect(document.querySelector('.values-grid')?.classList).toContain(
      'is-visible'
    );
    expect(document.querySelector('.about-cta')?.classList).toContain(
      'is-visible'
    );
  });

  it('navigates to a product, changes its quantity, and adds that quantity to the bag', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getAllByRole('link', { name: 'Daily Cloud Cream' })[0]
    );
    expect(
      await screen.findByRole('heading', { name: 'Daily Cloud Cream' })
    ).toBeTruthy();

    await user.click(screen.getByRole('button', { name: 'Increase quantity' }));
    await user.click(screen.getByRole('button', { name: 'Increase quantity' }));
    expect(
      screen.getByText('3', { selector: '[aria-live="polite"]' })
    ).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Decrease quantity' }));
    expect(
      screen.getByText('2', { selector: '[aria-live="polite"]' })
    ).toBeTruthy();

    await user.click(
      screen.getByRole('button', { name: 'Add to bag · $84.00' })
    );
    const cart = screen.getByRole('dialog', { name: 'Shopping bag' });
    expect(
      within(cart).getByRole('heading', { name: 'Daily Cloud Cream' })
    ).toBeTruthy();
    expect(within(cart).getByText('$84.00')).toBeTruthy();

    await user.click(
      within(cart).getByRole('button', { name: 'Add one Daily Cloud Cream' })
    );
    expect(within(cart).getByText('$126.00')).toBeTruthy();
    await user.click(
      within(cart).getByRole('button', { name: 'Remove one Daily Cloud Cream' })
    );
    expect(within(cart).getByText('$84.00')).toBeTruthy();
  });

  it('opens ingredient and ritual details in a keyboard-dismissible dialog and restores focus', async () => {
    Object.defineProperty(HTMLDialogElement.prototype, 'showModal', {
      configurable: true,
      value() {
        this.setAttribute('open', '');
      },
    });
    Object.defineProperty(HTMLDialogElement.prototype, 'close', {
      configurable: true,
      value() {
        this.removeAttribute('open');
      },
    });
    const user = userEvent.setup();
    render(<App />);
    const trigger = await screen.findByRole('button', {
      name: 'Quick view Daily Cloud Cream',
    });
    await user.click(trigger);
    const details = await screen.findByRole('dialog', {
      name: 'Daily Cloud Cream',
    });
    expect(within(details).getByText('Ceramides')).toBeTruthy();
    expect(
      within(details).getByText('Press over face and neck after serum.')
    ).toBeTruthy();
    expect(document.activeElement?.getAttribute('aria-label')).toBe(
      'Close product details'
    );
    await user.keyboard('{Escape}');
    await waitFor(() =>
      expect(
        screen.queryByRole('dialog', { name: 'Daily Cloud Cream' })
      ).toBeNull()
    );
    expect(document.activeElement).toBe(trigger);
  });

  it.each([
    {
      productId: 1,
      category: 'Skincare',
      firstLine: 'Chosen with care.',
      secondLine: 'Made for your everyday.',
    },
    {
      productId: 2,
      category: 'Makeup',
      firstLine: 'Color outside the lines.',
      secondLine: 'Softly worn, all yours.',
    },
    {
      productId: 4,
      category: 'Bath & Body',
      firstLine: 'Slow down and soak it in.',
      secondLine: 'Comfort from head to toe.',
    },
    {
      productId: 5,
      category: 'Candles',
      firstLine: 'Light a little warmth.',
      secondLine: 'Made for slower evenings.',
    },
    {
      productId: 8,
      category: 'Tools',
      firstLine: 'Thoughtful by design.',
      secondLine: 'An easy lift for daily rituals.',
    },
  ])(
    'shows the $category note and switches between product gallery views',
    async ({ productId, category, firstLine, secondLine }) => {
      const user = userEvent.setup();
      window.location.hash = `#product:${productId}`;
      render(<App />);

      await screen.findByText(`${category} · The Daze & Dewy edit`);
      const productName = screen.getByRole('heading', { level: 1 }).textContent;
      const detailButton = screen.getByRole('button', {
        name: 'View detail product image',
      });
      await user.click(detailButton);
      expect(detailButton.getAttribute('aria-pressed')).toBe('true');
      const mainGalleryButton = screen.getByRole('button', {
        name: 'View main product image',
      });
      const detailStageImage = within(mainGalleryButton).getByRole('img', {
        name: productName ?? '',
      });
      expect(detailStageImage.getAttribute('style')).not.toContain('transform');

      const noteButton = screen.getByRole('button', {
        name: 'View editorial note',
      });
      expect(noteButton.textContent).toContain(firstLine);
      expect(noteButton.textContent).toContain(secondLine);
      await user.click(noteButton);

      expect(mainGalleryButton.getAttribute('aria-pressed')).toBe('false');
      expect(mainGalleryButton.textContent).toContain(firstLine);
      expect(mainGalleryButton.textContent).toContain(secondLine);

      await user.click(mainGalleryButton);
      expect(mainGalleryButton.getAttribute('aria-pressed')).toBe('true');
      expect(
        within(mainGalleryButton).getByRole('img', {
          name: productName ?? '',
        })
      ).toBeTruthy();
    }
  );

  it('starts hosted Stripe Test Mode checkout without collecting card details', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn().mockResolvedValue({ ok: false });
    vi.stubGlobal('fetch', fetchMock);
    render(<App />);

    await user.click(
      screen.getAllByRole('link', { name: 'Daily Cloud Cream' })[0]
    );
    await user.click(
      await screen.findByRole('button', { name: 'Add to bag · $42.00' })
    );
    await user.click(screen.getByRole('button', { name: 'Checkout' }));
    await screen.findByRole('heading', { name: 'Checkout' });
    await user.type(
      within(screen.getByRole('main')).getByLabelText('Email address'),
      'shopper@example.com'
    );

    const expeditedShipping = screen.getByRole('radio', {
      name: /Expedited shipping/,
    });
    await user.click(expeditedShipping);
    await user.click(
      screen.getByRole('button', { name: /Continue to Stripe Test Checkout/ })
    );

    expect((await screen.findByRole('alert')).textContent).toContain(
      'Test checkout could not be started. Please try again.'
    );
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/checkout/session',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({
          email: 'shopper@example.com',
          shipping: 'expedited',
          items: [{ productId: 1, variantId: '50ml', quantity: 1 }],
        }),
      })
    );
    expect(screen.getByText('4242 4242 4242 4242')).toBeTruthy();
    expect(screen.getByText('4000 0000 0000 0002')).toBeTruthy();
    expect(screen.queryByLabelText('Card number')).toBeNull();
  });

  it('submits the newsletter form and clears its status when edited', async () => {
    const user = userEvent.setup();
    sendNewsletterConfirmationMock.mockResolvedValue({ mode: 'sent' });
    render(<App />);

    const emailInput = screen.getByLabelText('Email address');
    expect(emailInput.getAttribute('required')).not.toBeNull();
    await user.type(emailInput, 'reader@example.com');
    await user.click(screen.getByRole('button', { name: 'Join newsletter' }));

    expect((await screen.findByRole('status')).textContent).toBe(
      'Thanks for joining our newsletter. A confirmation email is on its way to reader@example.com.'
    );
    expect(sendNewsletterConfirmationMock).toHaveBeenCalledWith({
      email: 'reader@example.com',
    });
    await user.type(emailInput, 'm');
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('shows a demo note after a demo-mode newsletter confirmation', async () => {
    const user = userEvent.setup();
    sendNewsletterConfirmationMock.mockResolvedValue({ mode: 'demo' });
    render(<App />);

    await user.type(
      screen.getByLabelText('Email address'),
      'reader@example.com'
    );
    await user.click(screen.getByRole('button', { name: 'Join newsletter' }));

    expect(await screen.findByRole('status')).toHaveProperty(
      'textContent',
      'This demo simulated the confirmation; no email was sent and no subscription was saved.'
    );
  });

  it('prevents duplicate newsletter submissions while sending', async () => {
    const user = userEvent.setup();
    let resolveConfirmation: ((result: { mode: 'sent' }) => void) | undefined;
    sendNewsletterConfirmationMock.mockImplementation(
      () =>
        new Promise<{ mode: 'sent' }>((resolve) => {
          resolveConfirmation = resolve;
        })
    );
    render(<App />);

    await user.type(
      screen.getByLabelText('Email address'),
      'reader@example.com'
    );
    const submitButton = screen.getByRole('button', {
      name: 'Join newsletter',
    });
    await user.click(submitButton);
    await user.click(submitButton);

    expect(sendNewsletterConfirmationMock).toHaveBeenCalledTimes(1);
    expect(submitButton).toHaveProperty('disabled', true);
    resolveConfirmation?.({ mode: 'sent' });
  });

  it('closes the mobile menu and cart drawer with Escape', async () => {
    const user = userEvent.setup();
    render(<App />);

    const menuToggle = screen.getByRole('button', { name: 'Open menu' });
    await user.click(menuToggle);
    expect(menuToggle.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByText('Visit & contact')).toBeTruthy();
    await user.keyboard('{Escape}');
    expect(screen.queryByText('Visit & contact')).toBeNull();
    expect(menuToggle.getAttribute('aria-expanded')).toBe('false');

    await user.click(await screen.findByRole('button', { name: 'Open bag' }));
    const cart = screen.getByRole('dialog', { name: 'Shopping bag' });
    expect(cart.className).toContain('open');
    await user.keyboard('{Escape}');
    expect(cart.className).not.toContain('open');
  });

  it('closes search and suggestions when clicking outside the search control', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(await screen.findByRole('button', { name: 'Search' }));
    const search = screen.getByRole('combobox', { name: 'Search products' });
    await user.type(search, 'daily');
    expect(
      screen.getByRole('listbox', { name: 'Matching products' })
    ).toBeTruthy();

    await user.click(screen.getAllByRole('link', { name: 'Our story' })[0]);
    expect(
      screen.queryByRole('listbox', { name: 'Matching products' })
    ).toBeNull();
    expect(search.getAttribute('aria-expanded')).toBe('false');
  });
});
