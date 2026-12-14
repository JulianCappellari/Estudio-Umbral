// QA de la landing con el Chrome instalado (playwright-core, sin descargar navegadores).
// Uso: npm run serve (en otra terminal) y luego npm run qa
// Salida: docs/visual-review/*.png y docs/visual-review/qa-report.json
import { chromium } from 'playwright-core';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const BASE = process.env.QA_URL || 'http://localhost:4173/';
const OUT = 'docs/visual-review';
mkdirSync(OUT, { recursive: true });

const viewports = [
  { name: '390', width: 390, height: 844, mobile: true },
  { name: '768', width: 768, height: 1024, mobile: true },
  { name: '1024', width: 1024, height: 768 },
  { name: '1440', width: 1440, height: 900 },
];
const report = { base: BASE, date: new Date().toISOString(), viewports: {}, checks: {} };

const browser = await chromium.launch({ channel: 'chrome', headless: true });

async function newPage(vp, opts = {}) {
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 1,
    isMobile: !!vp.mobile,
    hasTouch: !!vp.mobile,
    bypassCSP: !!opts.bypassCSP,
    reducedMotion: opts.reducedMotion || 'no-preference',
    javaScriptEnabled: opts.js !== false,
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(`${m.type()}: ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('requestfailed', (r) => errors.push(`requestfailed: ${r.url()} ${r.failure()?.errorText}`));
  return { ctx, page, errors };
}

// Desplaza toda la página para disparar revelados y carga diferida
async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = Math.round(innerHeight * 0.6);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 140));
    }
    scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 1400));
  });
}

for (const vp of viewports) {
  const { ctx, page, errors } = await newPage(vp, { bypassCSP: true });
  const media = [];
  page.on('response', (r) => {
    const u = r.url();
    if (/\.(webp|webm|mp4|woff2|css|js)$/.test(u)) media.push(u.split('/').pop());
  });

  // Observadores de Web Vitals antes de cargar
  await page.addInitScript(() => {
    window.__vitals = { lcp: 0, cls: 0, lcpEl: '' };
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) { window.__vitals.lcp = e.startTime; window.__vitals.lcpEl = e.element?.tagName + '.' + (e.element?.className || ''); }
    }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) if (!e.hadRecentInput) window.__vitals.cls += e.value;
    }).observe({ type: 'layout-shift', buffered: true });
  });

  await page.goto(BASE, { waitUntil: 'load' });
  await page.waitForTimeout(vp.width >= 1024 ? 2600 : 1600);
  await page.screenshot({ path: `${OUT}/hero-${vp.name}.png` });

  const vitals = await page.evaluate(() => window.__vitals);
  const video = await page.evaluate(() => {
    const v = document.querySelector('.hero__video');
    return v ? { present: true, src: v.currentSrc.split('/').pop(), playing: v.classList.contains('is-playing'), time: v.currentTime } : { present: false };
  });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  const heroCheck = await page.evaluate(() => {
    const h1 = document.querySelector('h1').getBoundingClientRect();
    const cta = document.querySelector('.hero__actions .btn').getBoundingClientRect();
    return { h1Bottom: Math.round(h1.bottom), ctaBottom: Math.round(cta.bottom), vh: innerHeight };
  });

  if (vp.width >= 1024) {
    // Fotogramas del hero en movimiento: inicio (ya capturado), medio y final
    await page.waitForTimeout(1200);
    await page.screenshot({ path: `${OUT}/hero-${vp.name}-t-mid.png` });
    await page.waitForTimeout(2400);
    await page.screenshot({ path: `${OUT}/hero-${vp.name}-t-end.png` });
  }

  await scrollThrough(page);
  const overflowAfterScroll = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  // La captura de página completa expande el viewport (100svh = toda la página) y
  // deforma las escenas fijas: se captura el layout estático (sin la clase .motion),
  // que es además el que ven quienes piden movimiento reducido.
  await page.evaluate(() => { document.documentElement.classList.remove('motion'); dispatchEvent(new Event('scroll')); });
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${OUT}/full-${vp.name}.png`, fullPage: true });

  // axe-core (WCAG 2.x A/AA)
  await page.addScriptTag({ content: axeSource });
  const axe = await page.evaluate(async () => {
    const r = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] } });
    return r.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, sample: v.nodes[0]?.target }));
  });

  report.viewports[vp.name] = {
    vitals: { lcp_ms: Math.round(vitals.lcp), lcp_element: vitals.lcpEl, cls: Number(vitals.cls.toFixed(4)) },
    video, overflow_px: overflow, overflow_after_scroll_px: overflowAfterScroll, hero: heroCheck, axe, console: errors,
    media_loaded: [...new Set(media)],
  };
  await ctx.close();
}

/* ---- Menú móvil: teclado y Escape ---- */
{
  const { ctx, page, errors } = await newPage(viewports[0]);
  await page.goto(BASE, { waitUntil: 'load' });
  await page.click('[data-menu-toggle]');
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${OUT}/menu-390.png` });
  const openState = await page.evaluate(() => ({
    expanded: document.querySelector('[data-menu-toggle]').getAttribute('aria-expanded'),
    focused: document.activeElement?.textContent?.trim(),
  }));
  await page.keyboard.press('Escape');
  await page.waitForTimeout(100);
  const closedState = await page.evaluate(() => ({
    expanded: document.querySelector('[data-menu-toggle]').getAttribute('aria-expanded'),
    focusOnToggle: document.activeElement?.hasAttribute('data-menu-toggle'),
  }));
  report.checks.mobileMenu = { openState, closedState, errors };
  await ctx.close();
}

/* ---- Formulario: errores, preselección de área y mailto ---- */
{
  const { ctx, page, errors } = await newPage(viewports[3]);
  await page.goto(BASE, { waitUntil: 'load' });
  await page.click('summary:has-text("Contratos y negociación")');
  await page.click('[data-area="Contratos y negociación"]');
  const area = await page.$eval('#f-area', (s) => s.value);

  await page.click('.form button[type="submit"]');
  const emptyErrors = await page.$$eval('.field__error', (els) => els.map((e) => e.textContent).filter(Boolean));
  const focusedAfterInvalid = await page.evaluate(() => document.activeElement?.id);
  await page.locator('#contacto').screenshot({ path: `${OUT}/form-errors-1440.png` });

  await page.fill('#f-name', 'Ana Prueba');
  await page.fill('#f-email', 'ana@correo');
  await page.fill('#f-phone', 'abc');
  await page.fill('#f-message', 'Corta');
  await page.click('.form button[type="submit"]');
  const formatErrors = await page.$$eval('.field__error', (els) => els.map((e) => e.textContent).filter(Boolean));

  await page.fill('#f-email', 'ana@example.com');
  await page.fill('#f-phone', '+54 11 5555-5555');
  await page.fill('#f-message', 'Necesito revisar un contrato de distribución antes de firmarlo la semana próxima.');
  await page.check('#f-consent');
  const navPromise = page.waitForRequest(() => true, { timeout: 1500 }).catch(() => null);
  await page.click('.form button[type="submit"]');
  await navPromise;
  await page.waitForTimeout(300);
  const success = await page.evaluate(() => ({
    statusVisible: !document.querySelector('[data-form-status]').hidden,
    invalidLeft: document.querySelectorAll('[aria-invalid="true"]').length,
  }));
  await page.locator('#contacto').screenshot({ path: `${OUT}/form-success-1440.png` });
  report.checks.form = { preselectedArea: area, emptyErrors, focusedAfterInvalid, formatErrors, success, errors };
  await ctx.close();
}

/* ---- Apertura del hero al cargar: fotogramas inicio / medio / final ---- */
{
  const { ctx, page } = await newPage(viewports[3]);
  await page.goto(BASE, { waitUntil: 'commit' });
  for (const [t, name] of [[350, 'a'], [1100, 'b'], [2600, 'c']]) {
    await page.waitForTimeout(t - (name === 'a' ? 0 : name === 'b' ? 350 : 1100));
    await page.screenshot({ path: `${OUT}/intro-1440-${name}.png` });
  }
  await ctx.close();
}

/* ---- Escenas ligadas al scroll: fotogramas por tramo de progreso ---- */
// Para cada escena fija se lleva el scroll a un progreso p (0–1) del pin y se captura.
async function sceneFrames(vp, label) {
  const { ctx, page, errors } = await newPage(vp);
  await page.goto(BASE, { waitUntil: 'load' });
  await page.waitForTimeout(2600);
  const shots = {
    hero: [0, 0.35, 0.6, 0.85, 1],
    method: [0.05, 0.3, 0.55, 0.85],
    threshold: [0, 0.4, 0.75, 1],
  };
  const out = {};
  for (const [scene, ps] of Object.entries(shots)) {
    out[scene] = [];
    for (const p of ps) {
      const info = await page.evaluate(({ scene, p }) => {
        const el = document.querySelector(`[data-scene="${scene}"]`);
        const top = el.getBoundingClientRect().top + scrollY;
        const range = el.offsetHeight - innerHeight;
        scrollTo({ top: Math.round(top + Math.max(0, range) * p), behavior: 'instant' });
        return { range };
      }, { scene, p });
      await page.waitForTimeout(scene === 'method' ? 1100 : 450);
      const state = await page.evaluate((scene) => {
        const el = document.querySelector(`[data-scene="${scene}"]`);
        return {
          p: el.style.getPropertyValue('--p') || 'static',
          active: [...el.querySelectorAll('.step')].findIndex((s) => s.classList.contains('is-active')),
          header: document.querySelector('[data-header]').className,
        };
      }, scene);
      const file = `scene-${scene}-${label}-${String(Math.round(p * 100)).padStart(3, '0')}.png`;
      await page.screenshot({ path: `${OUT}/${file}` });
      out[scene].push({ target: p, ...info, ...state, file });
    }
  }
  // Manifiesto a contraluz: a mitad de lectura
  await page.evaluate(() => {
    const el = document.querySelector('[data-lit]');
    scrollTo({ top: el.getBoundingClientRect().top + scrollY - innerHeight * 0.55, behavior: 'instant' });
  });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${OUT}/scene-manifesto-${label}-mid.png` });
  out.manifesto = await page.evaluate(() => ({
    lit: document.querySelectorAll('[data-lit] .w.is-lit').length,
    total: document.querySelectorAll('[data-lit] .w').length,
    text: document.querySelector('[data-lit]').textContent.replace(/\s+/g, ' ').trim().slice(0, 60),
  }));
  // La imagen de la abertura final debe haberse cargado (clip-path en el contenedor, img lazy)
  out.thresholdImage = await page.evaluate(() => {
    const img = document.querySelector('.threshold__aperture img');
    return { complete: img.complete, naturalWidth: img.naturalWidth };
  });
  out.errors = errors;
  await ctx.close();
  return out;
}
report.checks.scenes = {
  1440: await sceneFrames(viewports[3], '1440'),
  390: await sceneFrames(viewports[0], '390'),
};

/* ---- Teclado: foco en el hero tras avanzar la escena vuelve al inicio ---- */
{
  const { ctx, page } = await newPage(viewports[3]);
  await page.goto(BASE, { waitUntil: 'load' });
  await page.waitForTimeout(1800);
  await page.evaluate(() => scrollTo({ top: innerHeight * 1.2, behavior: 'instant' }));
  await page.waitForTimeout(300);
  await page.evaluate(() => document.querySelector('.hero__actions .btn').focus());
  await page.waitForTimeout(300);
  report.checks.heroFocus = await page.evaluate(() => ({
    scrollY: Math.round(scrollY),
    ctaOpacity: getComputedStyle(document.querySelector('.hero__content')).opacity,
  }));
  await ctx.close();
}

/* ---- Movimiento reducido: sin video y contenido visible ---- */
{
  const { ctx, page, errors } = await newPage(viewports[3], { reducedMotion: 'reduce' });
  await page.goto(BASE, { waitUntil: 'load' });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${OUT}/reduced-1440-hero.png` });
  await scrollThrough(page);
  await page.screenshot({ path: `${OUT}/reduced-1440-full.png`, fullPage: true });
  const state = await page.evaluate(() => ({
    motionClass: document.documentElement.classList.contains('motion'),
    heroHeight: document.querySelector('.hero').offsetHeight,
    methodHeight: document.querySelector('.method').offsetHeight,
    thresholdP: getComputedStyle(document.querySelector('.threshold')).getPropertyValue('--p').trim(),
    stepsVisible: [...document.querySelectorAll('.step')].filter((s) => getComputedStyle(s).opacity === '1').length,
    video: !!document.querySelector('.hero__video'),
    hiddenReveals: [...document.querySelectorAll('[data-reveal]')].filter((el) => getComputedStyle(el).opacity === '0' || (el.dataset.reveal === 'slit' && getComputedStyle(el, '::before').content !== 'none')).length,
  }));
  report.checks.reducedMotion = { ...state, errors };
  await ctx.close();
}

/* ---- Sin JavaScript: contenido completo ---- */
{
  const { ctx, page, errors } = await newPage(viewports[0], { js: false });
  await page.goto(BASE, { waitUntil: 'load' });
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}/nojs-390.png`, fullPage: true });
  const state = await page.evaluate(() => ({
    sections: document.querySelectorAll('main section').length,
    formAction: document.querySelector('form').getAttribute('action'),
  }));
  report.checks.noJs = { ...state, errors };
  await ctx.close();
}

/* ---- Fallo de video: el poster se mantiene ---- */
{
  const { ctx, page, errors } = await newPage(viewports[3]);
  await page.route(/\.(webm|mp4)$/, (r) => r.abort());
  await page.goto(BASE, { waitUntil: 'load' });
  await page.waitForTimeout(2000);
  const state = await page.evaluate(() => ({
    videoLeft: !!document.querySelector('.hero__video'),
    posterVisible: document.querySelector('.hero__poster').getBoundingClientRect().width > 0,
  }));
  report.checks.videoFailure = { ...state, errors: errors.filter((e) => !/webm|mp4/.test(e)) };
  await ctx.close();
}

await browser.close();
writeFileSync(`${OUT}/qa-report.json`, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
