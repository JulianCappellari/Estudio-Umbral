// Capturas de presentación para el README. Uso: npm run serve y luego npm run screenshots.
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';

const BASE = process.env.QA_URL || 'http://localhost:4173/';
const OUT = 'docs/screenshots';
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });

async function open(opts) {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: 'load' });
  await page.waitForTimeout(3200);
  return { ctx, page };
}
const shot = (page, name) => page.screenshot({ path: `${OUT}/${name}.jpg`, type: 'jpeg', quality: 86 });

// p = avance (0–1) dentro de la sección; las escenas fijas dependen del scroll.
async function scrollTo(page, selector, p = 0, extra = 0) {
  await page.evaluate(([sel, progress, offset]) => {
    const el = document.querySelector(sel);
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = Math.max(0, el.offsetHeight - window.innerHeight);
    window.scrollTo({ top: top + travel * progress + offset, behavior: 'instant' });
  }, [selector, p, extra]);
  await page.waitForTimeout(2200);
}

{
  const { ctx, page } = await open({ viewport: { width: 1440, height: 900 } });
  await shot(page, '01-hero');
  for (const [name, selector, p, extra] of [
    ['03-areas', '#practica', 0, -20],
    ['04-metodo', '#metodo', 0.55],
    ['05-compromisos', '.commitments', 0],
    ['06-estudio', '#estudio', 0],
    ['07-umbral', '.threshold', 0.75],
    ['08-contacto', '#contacto', 0],
  ]) {
    await scrollTo(page, selector, p, extra);
    await shot(page, name);
  }
  await ctx.close();
}
{
  const { ctx, page } = await open({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await shot(page, 'movil-01-hero');
  await scrollTo(page, '#practica');
  await shot(page, 'movil-02-areas');
  await scrollTo(page, '#contacto');
  await shot(page, 'movil-03-contacto');
  await ctx.close();
}
// El manifiesto se ilumina con el scroll: se captura en su versión estática.
{
  const { ctx, page } = await open({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await scrollTo(page, '.manifesto', 0, 40);
  await shot(page, '02-manifiesto');
  await ctx.close();
}
await browser.close();
