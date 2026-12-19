import { expect, test } from '@playwright/test';

async function expectNoRuntimeErrors(page, action) {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await action();
  expect(errors).toEqual([]);
}

test('recorre todas las secciones sin errores de ejecución', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/#/inicio');
  await expect(page.locator('.home-hero__title')).toContainText('DUNE');
  const routes = [
    ['universo', 'Un recurso.'],
    ['facciones', 'Nadie lucha'],
    ['cronologia', 'La historia no solo'],
    ['historia', 'La caída de una Casa.'],
    ['conceptos', 'Comprende las reglas'],
    ['paul', 'No desea la guerra'],
  ];
  for (const [route, title] of routes) {
    await page.goto(`/#/${route}`);
    await expect(page.locator('main h1')).toContainText(title);
    await expect(page.locator('main')).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test('conserva la ruta inicial al recargar la página', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/#\/inicio/);
  await page.reload();
  await expect(page.locator('.home-hero__title')).toContainText('DUNE');
  await expect(page).toHaveURL(/#\/inicio/);
});

test('abre fichas relacionadas y permite cerrarlas con Escape', async ({ page }) => {
  await page.goto('/#/inicio');
  await page.locator('[data-entity-type="character"][data-entity-id="paul"]').first().click();
  await expect(page.locator('.entity-dialog')).toBeVisible();
  await expect(page.locator('.entity-dialog__title')).toHaveText('Paul Atreides');
  await expect(page.url()).toContain('entidad=character%3Apaul');
  await page.locator('.entity-dialog [data-entity-type="concept"][data-entity-id="visions"]').click();
  await expect(page.locator('.entity-dialog__title')).toContainText('visiones');
  await page.keyboard.press('Escape');
  await expect(page.locator('.entity-dialog')).not.toBeVisible();
  await expect(page).not.toHaveURL(/entidad=/);
});

test('busca entidades con teclado y abre el resultado activo', async ({ page }) => {
  await page.goto('/#/inicio');
  await page.keyboard.press('Control+k');
  await expect(page.locator('.search-dialog')).toBeVisible();
  await page.locator('.search-dialog input').fill('Shai-Hulud');
  await expect(page.locator('.search-result').first()).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page.locator('.search-dialog')).not.toBeVisible();
  await expect(page.locator('.entity-dialog')).toBeVisible();
});

test('los controles del universo actualizan sus visualizaciones', async ({ page }) => {
  await page.goto('/#/universo');
  await expect(page.locator('.political-node')).toHaveCount(5);
  await page.locator('[data-step="2"]').click();
  await expect(page.locator('.spice-cycle__detail')).toContainText('Viaje interestelar');
  await page.locator('[data-world="arrakis"]').click();
  await expect(page.locator('#world-copy h3')).toHaveText('Arrakis');
  await page.locator('[data-location="spice-fields"]').click();
  await expect(page.locator('.arrakis-map__detail h4')).toHaveText('Campos de extracción');
});

test('filtra la red, compara facciones y busca personajes', async ({ page }) => {
  await page.goto('/#/facciones');
  await expect(page.locator('.network-node')).toHaveCount(22);
  await page.locator('#network-faction').selectOption('fremen');
  await expect(page.locator('.network-node--character')).toHaveCount(5);
  await page.locator('#compare-a').selectOption('fremen');
  await expect(page.locator('#comparison-table')).toContainText('Transformar ecológicamente Arrakis');
  await page.locator('#character-search').fill('Jessica');
  await expect(page.locator('[data-character-card]:visible')).toHaveCount(1);
  await expect(page.locator('[data-character-card]:visible')).toContainText('Lady Jessica');
});

test('filtra la cronología y actualiza el grafo causal', async ({ page }) => {
  await page.goto('/#/cronologia');
  await page.locator('[data-stage="caladan"]').click();
  await expect(page.locator('.timeline-event:visible')).toHaveCount(3);
  await page.locator('.cause-graph__controls select').selectOption('spice-rescue');
  await expect(page.locator('.cause-graph__readout')).toContainText('El rescate de la cosechadora');
  await expect(page.locator('.cause-node.is-selected')).toHaveCount(1);
});

test('avanza por capítulos, conceptos y etapas de Paul', async ({ page }) => {
  await page.goto('/#/conceptos');
  await expect(page.locator('.concept-node')).toHaveCount(8);
  await page.locator('[data-concept-group="prophecy"]').click();
  await expect(page.locator('.concept-node.is-filtered')).toHaveCount(3);
  await page.locator('[data-water-step="2"]').click();
  await expect(page.locator('.water-system__detail')).toContainText('Comunidad');
  await page.goto('/#/historia');
  await expect(page.locator('.chapter')).toHaveCount(8);
  await page.goto('/#/paul');
  await page.locator('[data-paul-stage="5"]').click();
  await expect(page.locator('#journey-detail')).toContainText('El forastero aceptado');
  await page.locator('[data-vision-filter="contradicted"]').click();
  await expect(page.locator('.vision-case:visible')).toHaveCount(1);
  await expect(page.locator('.vision-case:visible')).toContainText('Jamis');
});

test.describe('experiencia móvil táctil', () => {
  test.use({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    deviceScaleFactor: 2,
  });

  for (const width of [320, 360, 390, 430]) {
    test(`mantiene todas las secciones dentro del viewport a ${width}px`, async ({ page }) => {
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.setViewportSize({ width, height: 844 });
      for (const route of ['inicio', 'universo', 'facciones', 'cronologia', 'historia', 'conceptos', 'paul']) {
        await page.goto(`/#/${route}`);
        await expect(page.locator('main')).toBeVisible();
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow, `Overflow horizontal en ${route} a ${width}px`).toBeLessThanOrEqual(1);
      }
      expect(errors).toEqual([]);
    });
  }

  test('permite usar el menú, la búsqueda y las fichas con gestos táctiles', async ({ page }) => {
    await page.goto('/#/inicio');
    const menu = page.locator('.menu-trigger');
    const search = page.locator('.search-trigger');
    for (const control of [menu, search]) {
      const box = await control.boundingBox();
      expect(box.width).toBeGreaterThanOrEqual(44);
      expect(box.height).toBeGreaterThanOrEqual(44);
    }

    await menu.tap();
    await expect(page.locator('.main-nav')).toBeVisible();
    await expect(menu).toHaveAttribute('aria-expanded', 'true');
    await expect(menu).toHaveAttribute('aria-label', 'Cerrar menú');
    await page.keyboard.press('Escape');
    await expect(page.locator('.main-nav')).not.toBeVisible();
    await expect(menu).toBeFocused();

    await menu.tap();
    await page.locator('[data-nav-section="universo"]').tap();
    await expect(page).toHaveURL(/#\/universo/);
    await expect(page.locator('.main-nav')).not.toBeVisible();
    await expect(menu).toHaveAttribute('aria-expanded', 'false');

    await search.tap();
    await expect(page.locator('.search-dialog')).toBeVisible();
    await expect(page.locator('.search-dialog input')).toHaveCSS('font-size', '16px');
    await page.locator('.search-dialog input').fill('Paul');
    await page.locator('.search-result').first().tap();
    await expect(page.locator('.entity-dialog')).toBeVisible();
    await page.locator('[data-close-dialog]').tap();
    await expect(page.locator('.entity-dialog')).not.toBeVisible();
  });

  test('reorganiza los diagramas al cambiar la orientación', async ({ page }) => {
    await page.goto('/#/universo');
    await expect(page.locator('.political-map')).toHaveAttribute('viewBox', '0 0 600 660');
    await page.setViewportSize({ width: 844, height: 390 });
    await expect(page.locator('.political-map')).toHaveAttribute('viewBox', '0 0 1000 610');
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator('.political-map')).toHaveAttribute('viewBox', '0 0 600 660');

    await page.goto('/#/conceptos');
    await expect(page.locator('.concept-map__canvas svg')).toHaveAttribute('viewBox', '0 0 600 900');
    await page.goto('/#/cronologia');
    await expect(page.locator('.cause-node.is-selected')).toHaveCount(1);
    await expect.poll(() => page.locator('.cause-graph__scroll').evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  });
});
