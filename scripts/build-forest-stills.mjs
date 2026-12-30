/**
 * Rebuild live hero posters as light forest stills.
 * Replaces the leftover purple films and the Pixelette support title.
 */
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VIDEO = path.join(ROOT, 'public', 'video');
const HERO = path.join(ROOT, 'public', 'hero');
const HOW = path.join(ROOT, 'public', 'how-we-work');

const PAPER = '#FCFCFB';
const MIST = '#EAECEB';
const LINE = '#D4D8D6';
const INK = '#0F1110';
const BODY = '#5C6360';
const FOREST = '#1B4332';
const SPARK = '#52B788';
const PINE = '#133024';

function frame(inner, w = 1280, h = 720) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" fill="${PAPER}"/>
  ${inner}
</svg>`;
}

function label(x, y, text, size = 22, fill = INK, weight = 600) {
  return `<text x="${x}" y="${y}" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}">${text}</text>`;
}

function card(x, y, w, h, title, sub) {
  return `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${MIST}" stroke="${LINE}"/>
    ${label(x + 20, y + 36, title, 20, FOREST)}
    ${sub ? label(x + 20, y + 62, sub, 15, BODY, 500) : ''}
  `;
}

const stills = {
  'support-hero-poster.webp': frame(`
    ${label(64, 78, 'Nuveni Technologies', 28, FOREST)}
    ${label(64, 112, 'Security and Support', 22, INK, 500)}
    <path d="M64 360 C 180 360, 200 180, 320 180 S 470 520, 590 520 S 740 220, 860 220 S 1040 430, 1216 430"
      fill="none" stroke="${LINE}" stroke-width="3"/>
    <path d="M64 300 C 190 300, 230 460, 360 460 S 500 200, 640 200 S 820 500, 980 500 S 1120 280, 1216 280"
      fill="none" stroke="${FOREST}" stroke-width="4"/>
    <circle cx="320" cy="180" r="8" fill="${SPARK}"/>
    <circle cx="590" cy="520" r="8" fill="${SPARK}"/>
    <circle cx="860" cy="220" r="8" fill="${SPARK}"/>
    <circle cx="360" cy="460" r="8" fill="${SPARK}"/>
    <circle cx="640" cy="200" r="8" fill="${SPARK}"/>
    <circle cx="980" cy="500" r="8" fill="${SPARK}"/>
    ${card(64, 560, 210, 88, 'Monitor', 'Detect the issue')}
    ${card(294, 560, 210, 88, 'Intervene', 'Agree the fix')}
    ${card(524, 560, 210, 88, 'Release', 'Ship and verify')}
    ${card(754, 560, 210, 88, 'Stabilise', 'Confirm recovery')}
  `),
  'engineering-hero-poster.webp': frame(`
    ${label(64, 90, 'Software built to last', 32, INK)}
    ${card(64, 150, 250, 110, 'Ideate', 'Agree the job')}
    ${card(340, 150, 250, 110, 'Design', 'Shape the release')}
    ${card(616, 150, 250, 110, 'Build', 'Ship working software')}
    ${card(892, 150, 250, 110, 'Integrate', 'Join existing tools')}
    <rect x="180" y="320" width="920" height="300" rx="18" fill="${MIST}" stroke="${LINE}"/>
    <rect x="220" y="360" width="840" height="18" rx="6" fill="${LINE}"/>
    <rect x="220" y="400" width="620" height="18" rx="6" fill="${FOREST}"/>
    <rect x="220" y="440" width="740" height="18" rx="6" fill="${LINE}"/>
    <rect x="220" y="500" width="180" height="72" rx="12" fill="${FOREST}"/>
    ${label(248, 545, 'Outcomes', 20, PAPER)}
    <rect x="430" y="512" width="36" height="60" rx="4" fill="${SPARK}"/>
    <rect x="478" y="488" width="36" height="84" rx="4" fill="${FOREST}"/>
    <rect x="526" y="456" width="36" height="116" rx="4" fill="${PINE}"/>
  `),
  'web-platforms-hero-poster.webp': frame(`
    ${label(64, 90, 'Web platforms', 32, INK)}
    ${card(80, 170, 240, 120, 'Authentication', 'Who can sign in')}
    ${card(360, 170, 240, 120, 'Workflow', 'What happens next')}
    ${card(640, 170, 240, 120, 'Payment', 'How money moves')}
    ${card(920, 170, 240, 120, 'CRM', 'Who the work is for')}
    <rect x="300" y="360" width="680" height="260" rx="18" fill="#fff" stroke="${LINE}"/>
    <circle cx="640" cy="470" r="36" fill="${FOREST}"/>
    ${label(430, 560, 'One operational surface', 22, BODY, 500)}
    <path d="M200 230 C 280 230, 300 430, 400 430" fill="none" stroke="${FOREST}" stroke-width="3"/>
    <path d="M1080 230 C 1000 230, 980 430, 880 430" fill="none" stroke="${FOREST}" stroke-width="3"/>
  `),
  'custom-software-hero-poster.webp': frame(`
    ${label(64, 90, 'Custom software and SaaS', 32, INK)}
    <circle cx="220" cy="380" r="70" fill="${MIST}" stroke="${LINE}" stroke-width="3"/>
    <circle cx="430" cy="380" r="70" fill="${MIST}" stroke="${LINE}" stroke-width="3"/>
    <circle cx="640" cy="380" r="70" fill="${FOREST}"/>
    <circle cx="850" cy="380" r="70" fill="${MIST}" stroke="${LINE}" stroke-width="3"/>
    <circle cx="1060" cy="380" r="70" fill="${MIST}" stroke="${LINE}" stroke-width="3"/>
    ${label(188, 386, 'Learn', 18, FOREST)}
    ${label(392, 386, 'Qualify', 18, FOREST)}
    ${label(608, 386, 'Deliver', 18, PAPER)}
    ${label(812, 386, 'Customer', 18, FOREST)}
    ${label(1018, 386, 'Reporting', 18, FOREST)}
    <path d="M290 380 H360 M500 380 H570 M710 380 H780 M920 380 H990" stroke="${SPARK}" stroke-width="4"/>
  `),
  'modernisation-hero-poster.webp': frame(`
    ${label(64, 90, 'Modernisation and integration', 32, INK)}
    ${card(70, 180, 280, 360, 'Legacy estate', 'Keep what still works')}
    <rect x="500" y="220" width="280" height="280" rx="140" fill="${MIST}" stroke="${FOREST}" stroke-width="4"/>
    ${label(548, 370, 'Agreed boundary', 20, FOREST)}
    ${card(930, 180, 280, 360, 'Connected systems', 'Join the live tools')}
    <path d="M350 360 H500" stroke="${SPARK}" stroke-width="6"/>
    <path d="M780 360 H930" stroke="${SPARK}" stroke-width="6"/>
  `),
  'cloud-data-hero-poster.webp': frame(`
    ${label(64, 90, 'Cloud and data engineering', 32, INK)}
    <circle cx="640" cy="360" r="54" fill="${FOREST}"/>
    ${[
      [280, 220],
      [280, 500],
      [640, 180],
      [640, 540],
      [1000, 220],
      [1000, 500],
    ]
      .map(
        ([x, y]) => `
      <line x1="640" y1="360" x2="${x}" y2="${y}" stroke="${LINE}" stroke-width="4"/>
      <circle cx="${x}" cy="${y}" r="34" fill="${MIST}" stroke="${FOREST}" stroke-width="3"/>
      <circle cx="${x}" cy="${y}" r="8" fill="${SPARK}"/>
    `,
      )
      .join('')}
    ${label(600, 366, 'Hub', 18, PAPER)}
  `),
  'ai-hero-poster.webp': frame(`
    ${label(64, 90, 'Workflow automation', 32, INK)}
    ${card(70, 170, 250, 140, 'Intake', 'Documents and requests')}
    ${card(360, 170, 250, 140, 'Triage', 'Route for review')}
    ${card(650, 170, 250, 140, 'Approval', 'A person decides')}
    ${card(940, 170, 250, 140, 'Handover', 'Write back to tools')}
    <path d="M195 310 V 430 H 1085 V 310" fill="none" stroke="${FOREST}" stroke-width="4"/>
    <circle cx="195" cy="430" r="8" fill="${SPARK}"/>
    <circle cx="485" cy="430" r="8" fill="${SPARK}"/>
    <circle cx="775" cy="430" r="8" fill="${SPARK}"/>
    <circle cx="1065" cy="430" r="8" fill="${SPARK}"/>
    ${card(300, 480, 680, 140, 'Existing systems stay in place', 'Approved information moves between them')}
  `),
};

async function writeWebp(file, svg, width, height) {
  mkdirSync(path.dirname(file), { recursive: true });
  await sharp(Buffer.from(svg)).resize(width, height).webp({ quality: 86 }).toFile(file);
}

async function writeJpeg(file, svg, width, height) {
  mkdirSync(path.dirname(file), { recursive: true });
  await sharp(Buffer.from(svg)).resize(width, height).jpeg({ quality: 86 }).toFile(file);
}

const processPhoto = frame(
  `
  <rect x="70" y="70" width="884" height="480" rx="8" fill="#fff" stroke="${LINE}"/>
  <rect x="110" y="220" width="200" height="160" rx="22" fill="${MIST}" stroke="${FOREST}" stroke-width="4"/>
  <rect x="412" y="220" width="200" height="160" rx="22" fill="${FOREST}"/>
  <rect x="714" y="220" width="200" height="160" rx="22" fill="${MIST}" stroke="${FOREST}" stroke-width="4"/>
  <path d="M310 300 H412" stroke="${SPARK}" stroke-width="8"/>
  <path d="M612 300 H714" stroke="${SPARK}" stroke-width="8"/>
  <polygon points="400,288 418,300 400,312" fill="${SPARK}"/>
  <polygon points="702,288 720,300 702,312" fill="${SPARK}"/>
  ${label(158, 312, 'Discover', 22, FOREST)}
  ${label(468, 312, 'Deliver', 22, PAPER)}
  ${label(786, 312, 'Run', 22, FOREST)}
`,
  1024,
  621,
);

const mobile = frame(
  `
  ${label(80, 100, 'Mobile applications', 36, INK)}
  <rect x="470" y="80" width="340" height="580" rx="36" fill="${FOREST}"/>
  <rect x="494" y="120" width="292" height="500" rx="18" fill="${PAPER}"/>
  ${label(530, 180, 'In your pocket', 24, INK)}
  ${card(520, 220, 240, 70, 'Assistant', '')}
  ${card(520, 310, 240, 70, 'Bookings', '')}
  ${card(520, 400, 240, 70, 'Alerts', '')}
  ${card(80, 220, 300, 140, 'Prepare', 'Ready before the day')}
  ${card(900, 220, 300, 140, 'Watch', 'A glanceable status')}
  ${card(80, 420, 300, 140, 'Act', 'Approve from the phone')}
`,
  1536,
  1024,
);

const experience = frame(
  `
  ${label(80, 90, 'Built around the people who use it', 32, INK)}
  <rect x="520" y="250" width="240" height="240" rx="18" fill="${FOREST}"/>
  ${label(548, 380, 'Experience', 24, PAPER)}
  ${card(80, 160, 300, 150, 'Engineering', 'Reliable products')}
  ${card(900, 160, 300, 150, 'AI and Automation', 'Controlled workflows')}
  ${card(80, 460, 300, 150, 'Security', 'Live systems stay safe')}
  ${card(900, 460, 300, 150, 'Support', 'Care after launch')}
  <path d="M380 235 H520 M760 235 H900 M380 535 H520 M760 535 H900" stroke="${SPARK}" stroke-width="5"/>
`,
  1240,
  900,
);

async function main() {
  for (const [name, svg] of Object.entries(stills)) {
    await writeWebp(path.join(VIDEO, name), svg, 1280, 720);
  }

  await writeJpeg(path.join(HOW, 'process.jpg'), processPhoto, 1024, 621);

  for (const [name, w] of [
    ['mobile-app-820.webp', 820],
    ['mobile-app-1240.webp', 1240],
    ['mobile-app-1536.webp', 1536],
  ]) {
    await writeWebp(path.join(HERO, name), mobile, w, Math.round((w * 1024) / 1536));
  }

  for (const [name, w, h] of [
    ['experience-layer-820.webp', 820, 596],
    ['experience-layer-1240.webp', 1240, 900],
    ['experience-layer-1860.webp', 1860, 1350],
    ['hero-artwork-820.webp', 820, 596],
    ['hero-artwork-1240.webp', 1240, 900],
    ['hero-artwork-1774.webp', 1774, 1288],
    ['support-lifecycle-820.webp', 820, 461],
    ['support-lifecycle-1240.webp', 1240, 698],
    ['support-lifecycle-1536.webp', 1536, 864],
  ]) {
    const svg = name.startsWith('support')
      ? stills['support-hero-poster.webp']
      : experience;
    await writeWebp(path.join(HERO, name), svg, w, h);
  }

  console.log('Wrote forest stills');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
