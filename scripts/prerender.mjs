import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const distHtmlPath = path.join(distDir, 'index.html');
const ssrEntryPath = path.join(ssrDir, 'entry-server.js');

if (!fs.existsSync(distHtmlPath)) {
  throw new Error(`Missing built client HTML at ${distHtmlPath}`);
}

if (!fs.existsSync(ssrEntryPath)) {
  throw new Error(`Missing built SSR entry at ${ssrEntryPath}`);
}

const template = fs.readFileSync(distHtmlPath, 'utf-8');
const { render } = await import(pathToFileURL(ssrEntryPath).href);
const appHtml = render();

if (!appHtml || appHtml.trim().length < 200) {
  throw new Error('Prerendered HTML is unexpectedly empty.');
}

const rootPlaceholder = '<div id="root"></div>';
if (!template.includes(rootPlaceholder)) {
  throw new Error(`Could not find ${rootPlaceholder} in dist/index.html`);
}

const finalHtml = template.replace(rootPlaceholder, `<div id="root">${appHtml}</div>`);
fs.writeFileSync(distHtmlPath, finalHtml, 'utf-8');

// Clean up temporary SSR bundle output
fs.rmSync(ssrDir, { recursive: true, force: true });

// Sanity check rendered visible word count and required CTAs in static HTML
const textOnly = appHtml
  .replace(/<[^>]+>/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();
const wordCount = textOnly.split(' ').filter(Boolean).length;

const requiredCtas = [
  'Book an Appointment',
  'WhatsApp Us',
  'Explore Our Services',
  'Contact Our Clinic',
];
const missingCtas = requiredCtas.filter((cta) => !appHtml.includes(cta));

if (missingCtas.length > 0) {
  throw new Error(`Prerendered HTML missing required CTAs: ${missingCtas.join(', ')}`);
}

console.log(
  `[prerender] Injected ${appHtml.length} bytes (${wordCount} readable words) into dist/index.html`
);
