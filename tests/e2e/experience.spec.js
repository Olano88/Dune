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
  const routes = ['universo', 'facciones', 'personajes', 'cronologia', 'historia', 'conceptos', 'paul', 'test'];
  for (const route of routes) {
    await page.goto(`/#/${route}`);
    await expect(page.locator('main')).toHaveAttribute('data-section', route);
    await expect(page.locator('main h1')).toBeVisible();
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
  await expect(page.locator('.network-node--character').first()).toBeVisible();
  await page.locator('#network-faction').selectOption('fremen');
  await expect(page.locator('.network-node--character')).toHaveCount(5);
  await page.locator('#compare-a').selectOption('fremen');
  await expect(page.locator('#comparison-table')).toContainText('Transformar ecológicamente Arrakis');
  await page.goto('/#/personajes');
  await page.locator('#character-group-mode').selectOption('narrative');
  await page.locator('#character-search').fill('Jessica');
  await expect(page.getByRole('button', { name: 'Abrir ficha de Lady Jessica' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Abrir ficha de Feyd-Rautha Harkonnen' })).toHaveCount(0);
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
  await expect(page.locator('.concept-card')).toHaveCount(9);
  await page.locator('.concept-card--lisan-al-gaib button').click();
  await expect(page.locator('.entity-dialog__title')).toContainText('Lisan al-Gaib');
  await page.getByRole('button', { name: 'Cerrar ficha' }).click();
  await page.locator('[data-water-step="2"]').click();
  await expect(page.locator('.water-system__detail')).toContainText('Comunidad');
  await page.goto('/#/historia');
  await expect(page.locator('.chapter')).toHaveCount(11);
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
      for (const route of ['inicio', 'universo', 'facciones', 'personajes', 'cronologia', 'historia', 'conceptos', 'paul', 'test']) {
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

    await page.goto('/#/cronologia');
    await expect(page.locator('.cause-node.is-selected')).toHaveCount(1);
    await expect.poll(() => page.locator('.cause-graph__scroll').evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  });

  test('conserva la película y el capítulo elegido en el índice', async ({ page }) => {
    await page.goto('/Dune/#/historia?parte=part1');
    await page.getByRole('button', { name: 'Abrir menú' }).tap();
    await page.locator('.main-nav').getByRole('button', { name: 'Parte Dos' }).tap();
    await expect(page).toHaveURL(/historia\?parte=part2$/);
    await expect(page.locator('.chapter')).toHaveCount(3);

    await page.getByRole('button', { name: 'En esta página' }).tap();
    await page.locator('.page-index-sheet').getByRole('link', { name: /La caída del Imperio/ }).tap();
    await expect(page).toHaveURL(/historia\?parte=part2&ancla=chapter-caida-del-imperio$/);
    await page.reload();
    await expect(page.locator('#chapter-caida-del-imperio')).toBeInViewport();
    await expect(page.locator('.chapter')).toHaveCount(3);
  });

  test('filtra las fichas y evita enlaces a la película excluida', async ({ page }) => {
    await page.goto('/Dune/#/personajes?parte=part1');
    await page.getByRole('button', { name: 'Abrir ficha de Paul Atreides' }).tap();
    const dialog = page.locator('.entity-dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'Duelo final y nuevo emperador' })).toHaveCount(0);
    await expect(dialog.getByRole('button', { name: 'El duelo con Jamis' })).toBeVisible();
    await page.goto('/Dune/#/personajes?parte=part1&entidad=event%3Afinal-duel');
    await expect(page).not.toHaveURL(/entidad=/);
    await expect(dialog).not.toBeVisible();

    await page.goto('/Dune/#/personajes?parte=part2');
    for (const name of ['Paul Atreides', 'Lady Jessica', 'Chani', 'Stilgar', 'Gurney Halleck']) {
      await expect(page.getByRole('button', { name: `Abrir ficha de ${name}`, exact: true }).first()).toBeVisible();
    }
    await expect(page.getByRole('button', { name: 'Abrir ficha de Duncan Idaho' })).toHaveCount(0);
    await page.getByRole('button', { name: 'Abrir ficha de Chani', exact: true }).tap();
    await expect(dialog).toContainText('El último plano de la película es suyo');
    await expect(dialog.getByRole('button', { name: 'Chani regresa sola al desierto' })).toBeVisible();
  });
});
