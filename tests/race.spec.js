import { expect, test } from '@playwright/test';

for (const [name, width, height, hasTouch] of [
  ['desktop', 960, 720, false],
  ['mobile', 360, 800, true],
]) {
  test.describe(name, () => {
    test.use({ viewport: { width, height }, hasTouch, isMobile: hasTouch, reducedMotion: 'reduce' });

    test('starts a race, shows the HUD, and opens results without browser errors', async ({ page }) => {
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
      await page.addInitScript(() => { Math.random = () => .5; });
      await page.goto('/front%20do%20site.html');
      await expect(page.locator('#game-container canvas')).toBeVisible();
      const start = page.getByRole('button', { name: 'Iniciar ignição' });
      await page.keyboard.press('Tab');
      await expect(start).toBeFocused();
      await expect(start).toHaveCSS('outline-style', 'solid');
      await page.keyboard.press('Enter');
      await expect(page.locator('#ui-layer')).toBeVisible();
      await expect(page.locator('#score-display')).not.toHaveText('000000');
      await expect(page.locator('#speed-display')).toHaveText(/\d+ MPH/);
      const mute = page.getByRole('button', { name: 'Silenciar som' });
      await page.keyboard.press('m');
      await expect(mute).toHaveAttribute('aria-pressed', 'true');
      await expect(mute).toHaveText('Mudo');
      await page.keyboard.press('m');
      await expect(mute).toHaveAttribute('aria-pressed', 'false');
      expect(await page.locator('html').evaluate(el => el.scrollWidth)).toBe(width);
      if (hasTouch) {
        const jump = page.locator('#touch-jump .touch-key');
        await expect(jump).toBeVisible();
        const hud = await page.locator('.hud-bottom').boundingBox();
        expect(hud.y + hud.height).toBeLessThan((await jump.boundingBox()).y);
      }
      await page.keyboard.press('p');
      const resume = page.getByRole('button', { name: 'Retomar' });
      await expect(resume).toBeFocused();
      await page.keyboard.press('Escape');
      await expect(page.getByRole('dialog', { name: 'Tempo suspenso' })).toBeHidden();
      const results = page.getByRole('dialog', { name: 'Fora do tempo' });
      await expect(results).toBeVisible({ timeout: 65_000 });
      await expect(results.getByRole('button', { name: 'Novo salto temporal' })).toBeFocused();
      await expect(page.locator('#final-score')).not.toHaveText('0');
      expect(errors).toEqual([]);
    });
  });
}
