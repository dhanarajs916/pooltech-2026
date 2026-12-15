import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { HERO_SLIDES, PROJECTS } from '../data/pooltechData';

const MOCK_GALLERY_MANIFEST = {
  categories: ['Infinity & View', 'Indoor & Waterfall', 'Villa & Courtyard'],
  items: [
    {
      id: 'mountain-edge-infinity',
      title: 'Mountain-Edge Infinity Pool',
      category: 'Infinity & View',
      image: './assets/aistudio/IMG-20261208-WA0538_a16cb7ce.webp',
      alt: 'Panoramic hilltop infinity pool',
    },
    {
      id: 'indoor-marble-waterfall',
      title: 'Indoor Marble Waterfall Lap Pool',
      category: 'Indoor & Waterfall',
      image: './assets/aistudio/IMG-20261208-WA0542_cbb768a4.webp',
      alt: 'Indoor marble waterfall pool',
    },
    {
      id: 'palm-courtyard-villa',
      title: 'Palm Courtyard Luxury Villa Pool',
      category: 'Villa & Courtyard',
      image: './assets/aistudio/IMG-20261208-WA0543_842e6375.webp',
      alt: 'Luxury villa courtyard pool',
    },
  ],
};

function setupDefaultFetchMock() {
  return vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
    const url = typeof input === 'string' ? input : input.toString();

    if (url.includes('gallery.json')) {
      return new Response(JSON.stringify(MOCK_GALLERY_MANIFEST), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (url.includes('send-mail.php')) {
      return new Response(
        JSON.stringify({ ok: true, refId: 'PT-20261213-4242' }),
        {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  });
}

describe('PoolTech International — Automated Smoke & Sanity Suite', () => {
  beforeEach(() => {
    setupDefaultFetchMock();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders the Home page with hero, services, featured projects, and navigation', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: /POOLTECH International/i })
    ).toBeInTheDocument();
    expect(screen.getByText(HERO_SLIDES[0].title)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /See The Amazing Work/i })
    ).toBeInTheDocument();
    expect(screen.getByText(PROJECTS[0].name)).toBeInTheDocument();

    const nav = screen.getByRole('navigation', { name: /Primary navigation/i });
    expect(within(nav).getByText('Home')).toBeInTheDocument();
    expect(within(nav).getByText('About Us')).toBeInTheDocument();
    expect(within(nav).getByText('Gallery')).toBeInTheDocument();
    expect(within(nav).getByText('Services')).toBeInTheDocument();
    expect(within(nav).getByText('Contact Us')).toBeInTheDocument();
  });

  it('switches hero showcase slides when clicking indicator dots', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByText(HERO_SLIDES[0].title)).toBeInTheDocument();

    const secondSlideDot = screen.getByRole('tab', {
      name: new RegExp(`Show slide 2: ${HERO_SLIDES[1].title}`, 'i'),
    });
    await user.click(secondSlideDot);

    await waitFor(() => {
      expect(screen.getByText(HERO_SLIDES[1].title)).toBeInTheDocument();
    });
  });

  it('opens and closes a Home featured project detail modal', async () => {
    const user = userEvent.setup();
    render(<App />);

    const projectCard = screen.getByRole('button', {
      name: new RegExp(PROJECTS[0].name, 'i'),
    });
    await user.click(projectCard);

    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText(PROJECTS[0].name)).toBeInTheDocument();
    expect(within(dialog).getByText(PROJECTS[0].filtration)).toBeInTheDocument();

    await user.click(
      within(dialog).getByRole('button', { name: /Close project details/i })
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('navigates across About Us, Services, Gallery, Contact Us, and back to Home', async () => {
    const user = userEvent.setup();
    render(<App />);

    const nav = screen.getByRole('navigation', { name: /Primary navigation/i });

    await user.click(within(nav).getByText('About Us'));
    expect(document.title).toMatch(/About Us/i);

    await user.click(within(nav).getByText('Services'));
    expect(document.title).toMatch(/Pool Engineering/i);

    await user.click(within(nav).getByText('Gallery'));
    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /Constructed Pools & Aquatic Portfolio/i,
      })
    ).toBeInTheDocument();

    await user.click(within(nav).getByText('Contact Us'));
    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /Contact Our Friendly Team/i,
      })
    ).toBeInTheDocument();

    await user.click(within(nav).getByText('Home'));
    expect(
      screen.getByRole('heading', { level: 1, name: /POOLTECH International/i })
    ).toBeInTheDocument();
  });

  it('filters completed pool photos by category and opens/closes the Gallery lightbox', async () => {
    const user = userEvent.setup();
    render(<App />);

    const nav = screen.getByRole('navigation', { name: /Primary navigation/i });
    await user.click(within(nav).getByText('Gallery'));

    await waitFor(() => {
      expect(screen.getByText('Mountain-Edge Infinity Pool')).toBeInTheDocument();
      expect(screen.getByText('Indoor Marble Waterfall Lap Pool')).toBeInTheDocument();
    });

    await user.click(screen.getByRole('tab', { name: 'Indoor & Waterfall' }));

    await waitFor(() => {
      expect(screen.getByText('Indoor Marble Waterfall Lap Pool')).toBeInTheDocument();
      expect(
        screen.queryByText('Mountain-Edge Infinity Pool')
      ).not.toBeInTheDocument();
    });

    await user.click(
      screen.getByRole('button', { name: /Indoor Marble Waterfall Lap Pool/i })
    );

    const lightbox = screen.getByRole('dialog', {
      name: /Indoor Marble Waterfall Lap Pool/i,
    });
    expect(lightbox).toBeInTheDocument();

    await user.click(
      within(lightbox).getByRole('button', { name: /Close photo viewer/i })
    );

    await waitFor(() => {
      expect(
        screen.queryByRole('dialog', { name: /Indoor Marble Waterfall Lap Pool/i })
      ).not.toBeInTheDocument();
    });
  });

  it('validates the Contact Us form and submits a valid pool inquiry cleanly', async () => {
    const user = userEvent.setup();
    render(<App />);

    const nav = screen.getByRole('navigation', { name: /Primary navigation/i });
    await user.click(within(nav).getByText('Contact Us'));

    // Submit empty form -> expect validation errors
    const submitBtn = await screen.findByRole('button', { name: /^Submit$/i });
    await user.click(submitBtn);
    expect(screen.getByText(/Please enter your name\./i)).toBeInTheDocument();
    expect(
      screen.getByText(/Please enter your email address\./i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Please enter a contact phone number\./i)
    ).toBeInTheDocument();

    // Fill valid inquiry details
    await user.type(screen.getByLabelText(/^Name$/i), 'Ahmed Al-Rashid');
    await user.type(screen.getByLabelText(/^Email$/i), 'ahmed@example.com');
    await user.type(screen.getByLabelText(/Phone number/i), '+968 9123 4567');
    await user.type(
      screen.getByLabelText(/^Message$/i),
      'Looking for an 8m x 4m villa infinity pool quote in Muscat.'
    );

    await user.click(screen.getByRole('button', { name: /^Submit$/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/Inquiry Sent Successfully!/i)
      ).toBeInTheDocument();
      expect(screen.getByText(/PT-20261213-4242/i)).toBeInTheDocument();
    });
  });

  it('switches regional phone contact between Oman and India in the navbar', async () => {
    const user = userEvent.setup();
    render(<App />);

    const header = screen.getByRole('banner');
    expect(within(header).getByText('+968 9764 3424')).toBeInTheDocument();

    await user.click(
      within(header).getByRole('button', { name: /Switch to India contact/i })
    );

    await waitFor(() => {
      expect(within(header).getByText('+91 977 816 4809')).toBeInTheDocument();
    });
  });
});
