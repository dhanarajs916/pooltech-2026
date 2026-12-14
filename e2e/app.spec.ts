import { test, expect } from '@playwright/test';

test.describe('PoolTech International — Real-Browser E2E Suite', () => {
  test('loads Home page cleanly with zero runtime errors, loaded hero imagery, and responsive slider layout', async ({
    page,
  }, testInfo) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/');

    // Hero banner background image actually decodes with real dimensions
    const heroImg = page
      .locator('#home img[alt*="Swimmer gliding"]')
      .first();
    await expect(heroImg).toBeVisible();
    await expect
      .poll(() =>
        heroImg.evaluate((el) => (el as HTMLImageElement).naturalWidth)
      )
      .toBeGreaterThan(0);

    // Center white POOLTECH wordmark loads cleanly
    const heroWordmark = page.locator('#home img[alt="POOLTECH International"]');
    await expect(heroWordmark).toBeVisible();
    await expect
      .poll(() =>
        heroWordmark.evaluate((el) => (el as HTMLImageElement).naturalWidth)
      )
      .toBeGreaterThan(0);

    // Hero bottom showcase thumbnail visibility matches breakpoint:
    // visible on desktop, removed/hidden on mobile
    const sliderThumb = page.locator(
      '#home img[alt*="Modern architectural villa"]'
    );
    if (testInfo.project.name === 'mobile-chromium') {
      await expect(sliderThumb).toBeHidden();
    } else {
      await expect(sliderThumb).toBeVisible();
    }

    // No horizontal page overflow at either desktop or mobile viewport
    const hasOverflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth + 1
    );
    expect(hasOverflow).toBe(false);

    // Clicking slide indicator dot switches the showcase slide
    await page
      .getByRole('tab', { name: /Show slide 2: Custom Spa/i })
      .click();
    await expect(
      page.getByText('Custom Spa, Sauna & Steam Rooms')
    ).toBeVisible();

    expect(pageErrors).toEqual([]);
  });

  test('navigates to Gallery from scrolled Home, resets scroll to top, filters photos, hovers ripple canvas, and opens lightbox', async ({
    page,
  }, testInfo) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/');

    // Scroll down first to verify page-switch scroll-to-top fix in a real browser
    await page.evaluate(() => window.scrollTo(0, 1200));

    if (testInfo.project.name === 'mobile-chromium') {
      await page
        .getByRole('button', { name: /Open navigation menu/i })
        .click();
      await page
        .getByRole('navigation', { name: /Mobile navigation/i })
        .getByText('Gallery')
        .click();
    } else {
      await page
        .getByRole('navigation', { name: /Primary navigation/i })
        .getByText('Gallery')
        .click();
    }

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Constructed Pools & Aquatic Portfolio/i,
      })
    ).toBeVisible();

    // Verify new page starts at the very top
    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBeLessThanOrEqual(5);

    // Wait for gallery photo card to load with valid image dimensions
    const targetCard = page.getByRole('button', {
      name: /Indoor Marble Waterfall Lap Pool/i,
    });
    await expect(targetCard).toBeVisible();

    // Hover the completed pool card on desktop to exercise interactive water ripple canvas
    if (testInfo.project.name === 'desktop-chromium') {
      await targetCard.hover();
      const rippleCanvas = targetCard.locator('canvas');
      await expect(rippleCanvas).toBeAttached();
    }

    // Filter by category tab
    await page.getByRole('tab', { name: 'Indoor & Waterfall' }).click();
    await expect(targetCard).toBeVisible();
    await expect(
      page.getByRole('button', { name: /Mountain-Edge Infinity Pool/i })
    ).toBeHidden();

    // Open and close lightbox
    await targetCard.click();
    const lightbox = page.getByRole('dialog', {
      name: /Indoor Marble Waterfall Lap Pool/i,
    });
    await expect(lightbox).toBeVisible();
    await lightbox
      .getByRole('button', { name: /Close photo viewer/i })
      .click();
    await expect(lightbox).toBeHidden();

    expect(pageErrors).toEqual([]);
  });

  test('validates and submits the Contact Us inquiry form without sending real emails', async ({
    page,
  }, testInfo) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    // Intercept PHP mail handler so automated tests never send live emails
    await page.route('**/send-mail.php', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true, refId: 'PT-E2E-9001' }),
      });
    });

    await page.goto('/');

    if (testInfo.project.name === 'mobile-chromium') {
      await page
        .getByRole('button', { name: /Open navigation menu/i })
        .click();
      await page
        .getByRole('navigation', { name: /Mobile navigation/i })
        .getByText('Contact Us')
        .click();
    } else {
      await page
        .getByRole('navigation', { name: /Primary navigation/i })
        .getByText('Contact Us')
        .click();
    }

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Contact Our Friendly Team/i,
      })
    ).toBeVisible();

    // Empty submit triggers inline validation
    await page.getByRole('button', { name: /^Submit$/i }).click();
    await expect(page.getByText('Please enter your name.')).toBeVisible();
    await expect(
      page.getByText('Please enter your email address.')
    ).toBeVisible();

    // Complete form & submit
    await page.getByLabel(/^Name$/i).fill('Nadia Al-Harthi');
    await page.getByLabel(/^Email$/i).fill('nadia@example.com');
    await page.getByLabel(/Phone number/i).fill('+968 9555 0199');
    await page
      .getByLabel(/^Message$/i)
      .fill('Requesting design & structural drawings for a Muscat villa pool.');

    await page.getByRole('button', { name: /^Submit$/i }).click();

    await expect(
      page.getByText('Inquiry Sent Successfully!')
    ).toBeVisible();
    await expect(page.getByText('PT-E2E-9001')).toBeVisible();

    expect(pageErrors).toEqual([]);
  });
});
