import { test, expect } from '@playwright/test';

/**
 * Visual regression tests for sxtnt design system components
 *
 * These tests capture screenshots of Storybook stories and compare
 * against baseline images to detect unintended visual changes.
 *
 * Run: pnpm exec playwright test
 * Update baselines: pnpm exec playwright test --update-snapshots
 */

test.describe('Atoms', () => {
  test.describe('Button', () => {
    test('all variants', async ({ page }) => {
      await page.goto('/iframe.html?id=atoms-button--all-variants&viewMode=story');
      await expect(page).toHaveScreenshot('button-all-variants.png');
    });

    test('loading state', async ({ page }) => {
      await page.goto('/iframe.html?id=atoms-button--loading&viewMode=story');
      // Wait for spinner animation to be visible
      await page.waitForTimeout(100);
      await expect(page).toHaveScreenshot('button-loading.png', {
        animations: 'disabled',
      });
    });
  });

  test.describe('Badge', () => {
    test('demand signals', async ({ page }) => {
      await page.goto('/iframe.html?id=atoms-badge--demand-signals&viewMode=story');
      await expect(page).toHaveScreenshot('badge-demand-signals.png');
    });

    test('all variants', async ({ page }) => {
      await page.goto('/iframe.html?id=atoms-badge--all-variants&viewMode=story');
      await expect(page).toHaveScreenshot('badge-all-variants.png');
    });
  });

  test.describe('Input', () => {
    test('all states', async ({ page }) => {
      await page.goto('/iframe.html?id=atoms-input--all-states&viewMode=story');
      await expect(page).toHaveScreenshot('input-all-states.png');
    });

    test('form example', async ({ page }) => {
      await page.goto('/iframe.html?id=atoms-input--form-example&viewMode=story');
      await expect(page).toHaveScreenshot('input-form-example.png');
    });
  });

  test.describe('Avatar', () => {
    test('sizes', async ({ page }) => {
      await page.goto('/iframe.html?id=atoms-avatar--sizes&viewMode=story');
      await expect(page).toHaveScreenshot('avatar-sizes.png');
    });

    test('all variants', async ({ page }) => {
      await page.goto('/iframe.html?id=atoms-avatar--all-variants&viewMode=story');
      await expect(page).toHaveScreenshot('avatar-all-variants.png');
    });
  });

  test.describe('Progress', () => {
    test('variants', async ({ page }) => {
      await page.goto('/iframe.html?id=atoms-progress--variants&viewMode=story');
      await expect(page).toHaveScreenshot('progress-variants.png');
    });

    test('goal progress stages', async ({ page }) => {
      await page.goto('/iframe.html?id=atoms-progress--goal-progress-stages&viewMode=story');
      await expect(page).toHaveScreenshot('progress-goal-stages.png');
    });
  });
});

test.describe('Molecules', () => {
  test.describe('IssueCard', () => {
    test('high priority bug', async ({ page }) => {
      await page.goto('/iframe.html?id=molecules-issuecard--high-priority-bug&viewMode=story');
      await expect(page).toHaveScreenshot('issue-card-high-priority.png');
    });

    test('triage queue', async ({ page }) => {
      await page.goto('/iframe.html?id=molecules-issuecard--triage-queue&viewMode=story');
      await expect(page).toHaveScreenshot('issue-card-triage-queue.png');
    });

    test('demand levels', async ({ page }) => {
      await page.goto('/iframe.html?id=molecules-issuecard--demand-levels&viewMode=story');
      await expect(page).toHaveScreenshot('issue-card-demand-levels.png');
    });
  });

  test.describe('ThemeCard', () => {
    test('growing theme', async ({ page }) => {
      await page.goto('/iframe.html?id=molecules-themecard--growing-theme&viewMode=story');
      await expect(page).toHaveScreenshot('theme-card-growing.png');
    });

    test('theme list', async ({ page }) => {
      await page.goto('/iframe.html?id=molecules-themecard--theme-list&viewMode=story');
      await expect(page).toHaveScreenshot('theme-card-list.png');
    });

    test('confidence levels', async ({ page }) => {
      await page.goto('/iframe.html?id=molecules-themecard--confidence-levels&viewMode=story');
      await expect(page).toHaveScreenshot('theme-card-confidence.png');
    });
  });

  test.describe('GoalCard', () => {
    test('in progress with blocker', async ({ page }) => {
      await page.goto('/iframe.html?id=molecules-goalcard--in-progress-with-blocker&viewMode=story');
      await expect(page).toHaveScreenshot('goal-card-blocker.png');
    });

    test('all statuses', async ({ page }) => {
      await page.goto('/iframe.html?id=molecules-goalcard--all-statuses&viewMode=story');
      await expect(page).toHaveScreenshot('goal-card-all-statuses.png');
    });

    test('roadmap view', async ({ page }) => {
      await page.goto('/iframe.html?id=molecules-goalcard--roadmap-view&viewMode=story');
      await expect(page).toHaveScreenshot('goal-card-roadmap.png');
    });
  });

  test.describe('LivingSummary', () => {
    test('complete', async ({ page }) => {
      await page.goto('/iframe.html?id=molecules-livingsummary--complete&viewMode=story');
      await expect(page).toHaveScreenshot('living-summary-complete.png');
    });

    test('in issue context', async ({ page }) => {
      await page.goto('/iframe.html?id=molecules-livingsummary--in-issue-context&viewMode=story');
      await expect(page).toHaveScreenshot('living-summary-context.png');
    });
  });
});

test.describe('Dark Theme', () => {
  test.beforeEach(async ({ page }) => {
    // Wait for page to load and set dark theme
    await page.addInitScript(() => {
      document.documentElement.setAttribute('data-theme', 'dark');
    });
  });

  test('button variants', async ({ page }) => {
    await page.goto('/iframe.html?id=atoms-button--all-variants&viewMode=story');
    await page.evaluate(() => {
      document.documentElement.setAttribute('data-theme', 'dark');
      document.body.style.backgroundColor = '#0f172a';
    });
    await expect(page).toHaveScreenshot('button-all-variants-dark.png');
  });

  test('badge variants', async ({ page }) => {
    await page.goto('/iframe.html?id=atoms-badge--all-variants&viewMode=story');
    await page.evaluate(() => {
      document.documentElement.setAttribute('data-theme', 'dark');
      document.body.style.backgroundColor = '#0f172a';
    });
    await expect(page).toHaveScreenshot('badge-all-variants-dark.png');
  });

  test('issue card', async ({ page }) => {
    await page.goto('/iframe.html?id=molecules-issuecard--high-priority-bug&viewMode=story');
    await page.evaluate(() => {
      document.documentElement.setAttribute('data-theme', 'dark');
      document.body.style.backgroundColor = '#0f172a';
    });
    await expect(page).toHaveScreenshot('issue-card-high-priority-dark.png');
  });
});
