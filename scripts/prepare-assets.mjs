// Copia los derivados web producidos en visual/ al directorio público y genera
// las fuentes subset. No modifica los originales de visual/.
import { copyFileSync, mkdirSync, rmSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

const root = process.cwd();
const media = join(root, 'site/assets/media');
const fonts = join(root, 'site/assets/fonts');
mkdirSync(media, { recursive: true });
mkdirSync(fonts, { recursive: true });

const files = {
  'visual/segunda-pasada/web': [
    'hero-umbral-poster-1440.webp', 'hero-umbral-luz-1440.webm', 'hero-umbral-luz-1440.mp4',
    'especialidades-doble-lectura-480.webp', 'especialidades-doble-lectura-880.webp',
    'trabajo-lectura-activa-640.webp', 'trabajo-lectura-activa-1200.webp',
    'equipo-mesa-compartida-640.webp', 'equipo-mesa-compartida-1200.webp',
  ],
  'visual/web': [
    'hero-umbral-desktop-1120.webp', 'hero-umbral-desktop-1672.webp',
    'hero-umbral-mobile-480.webp', 'hero-umbral-mobile-744.webp',
    'credibilidad-archivo-640.webp', 'credibilidad-archivo-1200.webp',
    'contacto-luz-400.webp', 'contacto-luz-800.webp',
  ],
  // Tercera pasada (rediseño v2): python visual/tercera-pasada/exportar.py
  'visual/tercera-pasada/web': [
    'grano-256.webp', 'practicas-encastre-480.webp', 'practicas-encastre-880.webp',
  ],
};
for (const [dir, list] of Object.entries(files)) {
  for (const f of list) {
    copyFileSync(join(root, dir, f), join(media, f));
    console.log('media ', f, (statSync(join(media, f)).size / 1024).toFixed(1), 'KiB');
  }
}

// Subset Latin + español. Conserva ejes variables y features OpenType.
const unicodes = 'U+0020-007E,U+00A0-00FF,U+2013-2014,U+2018-201E,U+2022,U+2026,U+2032-2033,U+20AC';
// La serif solo se usa en titulares (>= 18 px): se fija el peso en 420 y se
// conserva el eje óptico 18–60 (opsz automático). Reduce ~113 KiB a ~40 KiB.
const fontJobs = [
  ['node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-opsz-normal.woff2', 'source-serif-4-sub.woff2', ['wght=420', 'opsz=18:60']],
  ['node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2', 'instrument-sans-sub.woff2', ['wght=400:600']],
];
for (const [src, out, axes] of fontJobs) {
  const tmp = join(fonts, `_${out}`);
  execFileSync('python', ['-m', 'fontTools.subset', join(root, src),
    `--unicodes=${unicodes}`, '--layout-features=*', '--no-hinting', '--desubroutinize',
    '--flavor=woff2', `--output-file=${tmp}`], { stdio: 'inherit' });
  execFileSync('python', ['-m', 'fontTools.varLib.instancer', tmp, ...axes, '-q',
    '-o', join(fonts, out)], { stdio: 'inherit' });
  rmSync(tmp);
  console.log('font  ', out, (statSync(join(fonts, out)).size / 1024).toFixed(1), 'KiB');
}
