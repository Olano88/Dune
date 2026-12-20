import { expect, test } from '@playwright/test';

const basicPartOneAnswers = [
  'Arrakis', 'La reverenda madre Mohiam', 'Jamis', 'Duncan Idaho',
  'Para recuperar la humedad que pierde el cuerpo', 'Un cuchillo hecho con un diente de gusano',
];

test('mantiene ocultas las correcciones hasta completar el nivel y permite repetir', async ({ page }) => {
  await page.goto('/Dune/#/inicio?parte=part1');
  const testLink = page.getByRole('navigation', { name: 'Navegación principal' }).getByRole('link', { name: /Test/ });
  for (const width of [1401, 1251, 1101]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(testLink, `Enlace Test a ${width}px`).toBeInViewport({ ratio: 1 });
    await expect(page.getByRole('button', { name: 'Buscar en el archivo' }), `Búsqueda a ${width}px`).toBeInViewport({ ratio: 1 });
    await expect(page.locator('#header-part-switch'), `Selector de película a ${width}px`).toBeInViewport({ ratio: 1 });
  }
  await testLink.click();
  await expect(page.getByRole('heading', { name: 'Test de Dune' })).toBeVisible();
  await page.getByRole('button', { name: /Básico/ }).click();
  await expect(page.getByText('Básico · Pregunta 1 de 6')).toBeVisible();

  const next = page.getByRole('button', { name: 'Siguiente pregunta' });
  await next.click();
  await expect(page.getByRole('progressbar')).toHaveAttribute('value', '0');

  await page.getByRole('radio', { name: 'Caladan' }).check();
  await next.click();
  await expect(page.getByText('Básico · Pregunta 2 de 6')).toBeVisible();
  await expect(page.getByRole('progressbar')).toHaveAttribute('value', '1');
  await expect(page.getByText(/respuesta incorrecta|de 6 aciertos/i)).toHaveCount(0);

  for (const answer of basicPartOneAnswers.slice(1, -1)) {
    await page.getByRole('radio', { name: answer, exact: true }).check();
    await next.click();
  }

  const finish = page.getByRole('button', { name: 'Finalizar test' });
  await finish.click();
  await expect(page.getByRole('progressbar')).toHaveAttribute('value', '5');
  await page.getByRole('radio', { name: basicPartOneAnswers.at(-1), exact: true }).check();
  await expect(page.getByText(/respuesta correcta|de 6 aciertos|revisar respuestas/i)).toHaveCount(0);
  await finish.click();
  await expect(page.getByRole('heading', { name: '5 de 6 aciertos' })).toBeFocused();
  await expect(page.getByText(/Muy buen resultado/)).toBeVisible();
  await page.getByText('Revisar respuestas').click();
  await expect(page.getByText('La respuesta correcta era Arrakis.')).toBeVisible();
  await expect(page.getByText('Acertaste con Jamis.')).toBeVisible();

  await page.getByRole('button', { name: 'Repetir nivel' }).click();
  await expect(page.getByRole('progressbar')).toHaveAttribute('value', '0');
  await expect(page.getByRole('radio', { name: 'Caladan' })).not.toBeChecked();
});

for (const [score, message] of [[0, /Te conviene repasar/], [3, /Vas por buen camino/], [6, /Pleno de aciertos/]]) {
  test(`muestra un mensaje adaptado a ${score} aciertos`, async ({ page }) => {
    await page.goto('/Dune/#/test?parte=part1');
    await page.getByRole('button', { name: /Básico/ }).click();

    for (const [index, answer] of basicPartOneAnswers.entries()) {
      const option = page.getByRole('radio', { name: answer, exact: true });
      if (index < score) await option.check();
      else await page.locator('.quiz-option').filter({ hasNot: option }).first().getByRole('radio').check();
      const button = index === basicPartOneAnswers.length - 1 ? 'Finalizar test' : 'Siguiente pregunta';
      await page.getByRole('button', { name: button }).click();
    }

    await expect(page.getByRole('heading', { name: `${score} de 6 aciertos` })).toBeVisible();
    await expect(page.getByText(message)).toBeVisible();
  });
}

test('ajusta las preguntas a la película seleccionada en el móvil', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/Dune/#/test?parte=all');
  await expect(page.getByRole('button', { name: /Avanzado.*12 preguntas/ })).toBeVisible();

  const scope = page.locator('.quiz-scope');
  await scope.getByRole('button', { name: /Parte Dos/ }).click();
  await expect(scope.getByRole('button', { name: /Parte Dos/ })).toBeFocused();
  await expect(scope.getByText('Spoilers de Dune: Parte Dos (2024)')).toBeVisible();
  await page.getByRole('button', { name: /Avanzado.*6 preguntas/ }).click();
  await expect(page.getByRole('heading', { name: /Stilgar y Chani/ })).toBeVisible();
  await expect(page.getByText('Avanzado · Pregunta 1 de 6')).toBeVisible();

  const contentFits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  expect(contentFits).toBe(true);
});
