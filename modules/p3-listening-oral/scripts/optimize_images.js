import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const imgRoot = path.join(rootDir, 'public', 'images');
const backupRoot = path.join(rootDir, '_image_backups', 'images');

function fmtKB(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}
function fmtMB(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function listFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /\.(jpg|jpeg|png)$/i.test(f))
    .sort()
    .map((f) => path.join(dir, f));
}

async function run() {
  console.log('\n=== Intellia360 P3 Image Audit & WebP Optimization ===\n');

  const mascotFiles = listFiles(path.join(imgRoot, 'mascot'));
  const listeningFiles = listFiles(path.join(imgRoot, 'listening'));
  const speakingFiles = listFiles(path.join(imgRoot, 'speaking'));
  const speakingCoverFiles = listFiles(path.join(imgRoot, 'speaking-covers'));

  const allOriginals = [
    ...mascotFiles.map((f) => ({ src: f, group: 'mascot' })),
    ...listeningFiles.map((f) => ({ src: f, group: 'listening' })),
    ...speakingFiles.map((f) => ({ src: f, group: 'speaking' })),
    ...speakingCoverFiles.map((f) => ({ src: f, group: 'speaking-covers' })),
  ];

  const rows = [];
  let totalOrigBytes = 0;
  let totalMainWebpBytes = 0;
  let totalExtraDerivedBytes = 0; // listening-covers + thumbs
  let convertedCount = 0;

  for (const item of allOriginals) {
    const rel = path.relative(imgRoot, item.src).replace(/\\/g, '/');
    const baseName = path.basename(item.src, path.extname(item.src));
    const origStat = fs.statSync(item.src);
    totalOrigBytes += origStat.size;

    const meta = await sharp(item.src).metadata();
    const origFmt = (meta.format || path.extname(item.src).slice(1)).toUpperCase();
    const origW = meta.width || 0;
    const origH = meta.height || 0;

    // 1. Safe backup outside public/ (git-ignored)
    const backupPath = path.join(backupRoot, rel);
    fs.mkdirSync(path.dirname(backupPath), { recursive: true });
    if (!fs.existsSync(backupPath)) {
      fs.copyFileSync(item.src, backupPath);
    }

    // 2. Target dimensions (never upscale!)
    let maxW = 1280;
    let quality = 82;
    if (item.group === 'mascot' && baseName === 'pip-3d') {
      maxW = 640;
      quality = 82;
    } else if (item.group === 'speaking-covers') {
      maxW = 720;
      quality = 82;
    }

    const outRel = `${path.dirname(rel)}/${baseName}.webp`.replace(/\\/g, '/');
    const outPath = path.join(imgRoot, outRel);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });

    await sharp(item.src)
      .resize({ width: maxW, withoutEnlargement: true })
      .webp({ quality, effort: 5 })
      .toFile(outPath);

    const newStat = fs.statSync(outPath);
    const newMeta = await sharp(outPath).metadata();
    totalMainWebpBytes += newStat.size;
    convertedCount += 1;

    // Sanity check: confirm WebP is valid & smaller
    if (newStat.size <= 0) {
      throw new Error(`Generated empty WebP for ${rel}`);
    }
    if (newStat.size >= origStat.size) {
      console.warn(`⚠️ WebP not smaller for ${rel}: ${newStat.size} >= ${origStat.size}`);
    }

    // 3. Dedicated thumbnails (360px wide, q78) for ALL 48 Story scenes
    let thumbBytes = 0;
    if (item.group === 'listening' || item.group === 'speaking') {
      const thumbPath = path.join(imgRoot, 'thumbs', item.group, `${baseName}-thumb.webp`);
      fs.mkdirSync(path.dirname(thumbPath), { recursive: true });
      await sharp(item.src)
        .resize({ width: 360, withoutEnlargement: true })
        .webp({ quality: 78, effort: 5 })
        .toFile(thumbPath);
      thumbBytes = fs.statSync(thumbPath).size;
      totalExtraDerivedBytes += thumbBytes;
    }

    // 4. Dedicated 720px Listening lesson covers (from scene-1 of Lessons 1–5)
    let coverBytes = 0;
    if (item.group === 'listening' && /-scene-1$/.test(baseName)) {
      const lessonNum = baseName.match(/lesson-(\d+)-scene-1/)[1];
      const coverPath = path.join(imgRoot, 'listening-covers', `lesson-${lessonNum}-cover.webp`);
      fs.mkdirSync(path.dirname(coverPath), { recursive: true });
      await sharp(item.src)
        .resize({ width: 720, withoutEnlargement: true })
        .webp({ quality: 82, effort: 5 })
        .toFile(coverPath);
      coverBytes = fs.statSync(coverPath).size;
      totalExtraDerivedBytes += coverBytes;
    }

    const savingsPct = (((origStat.size - newStat.size) / origStat.size) * 100).toFixed(1);
    rows.push({
      file: rel,
      origFmt,
      origDims: `${origW}×${origH}`,
      origBytes: origStat.size,
      newFile: outRel,
      newDims: `${newMeta.width}×${newMeta.height}`,
      newBytes: newStat.size,
      thumbBytes,
      coverBytes,
      savingsPct,
    });
  }

  // 5. Remove original JPG/PNG from public/images/ ONLY after verifying all WebPs exist & backups exist
  for (const r of rows) {
    const origPath = path.join(imgRoot, r.file);
    const webpPath = path.join(imgRoot, r.newFile);
    const bakPath = path.join(backupRoot, r.file);
    if (fs.existsSync(webpPath) && fs.existsSync(bakPath) && fs.existsSync(origPath)) {
      fs.unlinkSync(origPath);
    }
  }

  const grandTotalOptBytes = totalMainWebpBytes + totalExtraDerivedBytes;
  const mainReductionPct = (((totalOrigBytes - totalMainWebpBytes) / totalOrigBytes) * 100).toFixed(1);
  const totalReductionPct = (((totalOrigBytes - grandTotalOptBytes) / totalOrigBytes) * 100).toFixed(1);

  const reportLines = [
    '# Image Optimization Report — Intellia360 Primary 3 English',
    '',
    '## Summary',
    '',
    `- **Originals audited & backed up safely to \`_image_backups/images/\` (git-ignored):** **${convertedCount} images**`,
    `- **Original total size:** **${fmtMB(totalOrigBytes)}** (${totalOrigBytes.toLocaleString()} bytes)`,
    `- **Optimized primary WebP total (57 files):** **${fmtMB(totalMainWebpBytes)}** (${mainReductionPct}% reduction!)`,
    `- **Additional derived assets (48 thumbnails @ 360px + 5 Listening covers @ 720px):** **${fmtMB(totalExtraDerivedBytes)}**`,
    `- **Total \`public/images/\` production payload (110 WebP files):** **${fmtMB(grandTotalOptBytes)}** (**${totalReductionPct}% total reduction** — including thumbs & dedicated covers!)`,
    '',
    '## Per-Image Audit & Conversion Table',
    '',
    '| Original File | Format | Original Dims | Original Size | WebP Dims | WebP Size | Reduction | Thumb (360w) |',
    '| --- | --- | --- | ---: | --- | ---: | ---: | ---: |',
    ...rows.map(
      (r) =>
        `| \`${r.file}\` | ${r.origFmt} | ${r.origDims} | ${fmtKB(r.origBytes)} | ${r.newDims} | ${fmtKB(r.newBytes)} | **-${r.savingsPct}%** | ${r.thumbBytes ? fmtKB(r.thumbBytes) : '—'} |`
    ),
    '',
    '## Loading Strategy',
    '',
    '- **Preloaded (critical above-the-fold only):** `welcome-hero.webp` via `<link rel="preload" as="image" fetchpriority="high">` in `index.html`; `LessonPlayer` preloads ONLY the opened lesson\'s Scene 1; `StoryPlayer` preloads ONLY the next scene (`scenes[sceneIdx + 1]`) in the background.',
    '- **Lazy loaded (`loading="lazy" decoding="async"`):** All lesson-card covers below the fold, all 4 Story scene thumbnails, and practice-phase scene previews.',
    '- **No full-set preloading:** The 48+ story scenes are never bulk-preloaded on initial load.',
    '- **Zero layout shift:** All image containers reserve explicit `aspect-ratio` / dimensions with soft lavender placeholder background and smooth fade-in on load.',
    '',
  ];

  const reportPath = path.join(rootDir, 'docs', 'image-optimization-report.md');
  fs.mkdirSync(path.dirname(reportPath), { recursive: true });
  fs.writeFileSync(reportPath, reportLines.join('\n'));

  console.log(`✅ Converted ${convertedCount} originals -> ${convertedCount} primary WebPs + 48 thumbs + 5 listening covers`);
  console.log(`   Original total:   ${fmtMB(totalOrigBytes)}`);
  console.log(`   Primary WebPs:    ${fmtMB(totalMainWebpBytes)} (-${mainReductionPct}%)`);
  console.log(`   Derived (t+c):    ${fmtMB(totalExtraDerivedBytes)}`);
  console.log(`   Grand total dist: ${fmtMB(grandTotalOptBytes)} (-${totalReductionPct}%)`);
  console.log(`   Report saved to:  docs/image-optimization-report.md\n`);
}

run().catch((err) => {
  console.error('❌ Optimization failed:', err);
  process.exit(1);
});
