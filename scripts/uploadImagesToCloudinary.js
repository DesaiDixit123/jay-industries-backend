/**
 * Upload all local images to Cloudinary and replace "/images/..." paths
 * in source files with Cloudinary URLs (f_auto,q_auto optimized).
 *
 * Usage:  npm run upload:images
 */
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { v2 as cloudinary } from 'cloudinary';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..', '..');
const IMAGES_DIR = path.join(ROOT, 'frontend', 'public', 'images');
const MAP_FILE = path.join(__dirname, 'cloudinary-map.json');
const BASE_FOLDER = 'jay-industries';

const FILES_TO_REWRITE = [
  'backend/scripts/seedData.js',
  'frontend/src/config/demoPreviewData.js',
  'frontend/src/components/sections/AboutSection.jsx',
  'frontend/src/components/sections/CtaSection.jsx',
  'frontend/src/components/sections/QualitySection.jsx',
  'frontend/src/components/sections/WhyChooseUsSection.jsx',
  'frontend/index.html',
];

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? walk(full) : /\.(jpe?g|png|webp|gif|svg)$/i.test(e.name) ? [full] : [];
  });

const optimize = (url) => url.replace('/image/upload/', '/image/upload/f_auto,q_auto/');

async function main() {
  const files = walk(IMAGES_DIR);
  console.log(`[Cloudinary] Uploading ${files.length} images...`);
  const map = {};

  for (const file of files) {
    const rel = path.relative(IMAGES_DIR, file).split(path.sep).join('/'); // gallery/gallery-1.jpg
    const publicId = `${BASE_FOLDER}/${rel.replace(/\.[^.]+$/, '')}`;
    const res = await cloudinary.uploader.upload(file, {
      public_id: publicId,
      overwrite: true,
      resource_type: 'image',
    });
    map[`/images/${rel}`] = optimize(res.secure_url);
    console.log(`  ✓ /images/${rel}`);
  }

  fs.writeFileSync(MAP_FILE, JSON.stringify(map, null, 2));
  console.log(`[Cloudinary] Map saved -> ${MAP_FILE}`);

  // Rewrite references (longest keys first to avoid partial matches)
  const keys = Object.keys(map).sort((a, b) => b.length - a.length);
  for (const relFile of FILES_TO_REWRITE) {
    const full = path.join(ROOT, relFile);
    if (!fs.existsSync(full)) continue;
    let src = fs.readFileSync(full, 'utf8');
    let count = 0;
    for (const k of keys) {
      const parts = src.split(k);
      if (parts.length > 1) {
        count += parts.length - 1;
        src = parts.join(map[k]);
      }
    }
    fs.writeFileSync(full, src);
    console.log(`  ↻ ${relFile}: ${count} replacements`);
  }
  console.log('[Cloudinary] Done.');
}

main().catch((err) => {
  console.error('[Cloudinary] Failed:', err.message);
  process.exit(1);
});
