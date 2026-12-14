import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const SRC_DIR = path.join(ROOT, 'src');

const errors = [];
const checks = [];

function pass(message) {
  checks.push(`PASS: ${message}`);
}

function fail(message) {
  errors.push(`FAIL: ${message}`);
}

function collectFiles(dir, exts) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(fullPath, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      results.push(fullPath);
    }
  }
  return results;
}

// 1. Check required deployment files in dist/
if (!fs.existsSync(DIST_DIR)) {
  fail('dist/ directory does not exist. Run "npm run build" first.');
} else {
  const requiredDistFiles = [
    'index.html',
    'send-mail.php',
    '.htaccess',
    'robots.txt',
    'gallery/gallery.json',
  ];

  for (const rel of requiredDistFiles) {
    const full = path.join(DIST_DIR, rel);
    if (fs.existsSync(full)) {
      pass(`dist/${rel} exists`);
    } else {
      fail(`Missing required deployment file: dist/${rel}`);
    }
  }

  // 2. Verify dist/index.html uses relative ./ asset paths for subfolder (/beta/) hosting
  const indexPath = path.join(DIST_DIR, 'index.html');
  if (fs.existsSync(indexPath)) {
    const html = fs.readFileSync(indexPath, 'utf8');
    const absoluteAssetMatch = html.match(/(?:src|href)=["']\/assets\//g);
    if (absoluteAssetMatch) {
      fail(
        `dist/index.html contains root-absolute /assets/ references (${absoluteAssetMatch.length}), which break under /beta/ subfolder deployment.`
      );
    } else {
      pass('dist/index.html uses relative asset paths compatible with /beta/ hosting');
    }
  }

  // 3. Validate gallery.json manifest & verify every gallery image exists in dist/
  const galleryJsonPath = path.join(DIST_DIR, 'gallery/gallery.json');
  if (fs.existsSync(galleryJsonPath)) {
    try {
      const manifest = JSON.parse(fs.readFileSync(galleryJsonPath, 'utf8'));
      if (!Array.isArray(manifest.items) || manifest.items.length === 0) {
        fail('dist/gallery/gallery.json has no items');
      } else {
        const seenIds = new Set();
        let missingGalleryAssets = 0;

        for (const item of manifest.items) {
          if (!item.id || !item.title || !item.image || !item.alt) {
            fail(`Gallery item missing required fields: ${JSON.stringify(item)}`);
            continue;
          }
          if (seenIds.has(item.id)) {
            fail(`Duplicate gallery item id: ${item.id}`);
          }
          seenIds.add(item.id);

          if (item.image.startsWith('/')) {
            fail(`Gallery image "${item.image}" should be relative (./assets/...)`);
          }

          const resolved = path.join(DIST_DIR, item.image.replace(/^\.\//, ''));
          if (!fs.existsSync(resolved)) {
            fail(`Missing gallery image in dist/: ${item.image}`);
            missingGalleryAssets++;
          }
        }

        if (missingGalleryAssets === 0) {
          pass(
            `gallery.json valid (${manifest.items.length} unique pool items, all images verified in dist/)`
          );
        }
      }
    } catch (err) {
      fail(`Invalid JSON in dist/gallery/gallery.json: ${err.message}`);
    }
  }

  // 4. Verify all ./assets/... references across src/ exist in dist/
  const srcFiles = collectFiles(SRC_DIR, ['.ts', '.tsx', '.css']).filter(
    (file) => !file.includes(`${path.sep}test${path.sep}`)
  );
  const referencedAssets = new Set();
  const assetRegex = /\.\/assets\/[A-Za-z0-9._/-]+/g;

  for (const file of srcFiles) {
    const content = fs.readFileSync(file, 'utf8');
    const matches = content.match(assetRegex) ?? [];
    for (const match of matches) {
      referencedAssets.add(match);
    }
  }

  let missingSrcAssets = 0;
  for (const assetPath of referencedAssets) {
    const resolved = path.join(DIST_DIR, assetPath.replace(/^\.\//, ''));
    if (!fs.existsSync(resolved)) {
      fail(`Referenced asset missing in dist/: ${assetPath}`);
      missingSrcAssets++;
    }
  }

  if (missingSrcAssets === 0) {
    pass(
      `All ${referencedAssets.size} referenced ./assets/* files in src/ exist in dist/`
    );
  }
}

console.log('\nPoolTech Build & Asset Sanity Check');
console.log('===================================');
for (const line of checks) {
  console.log(`  ✓ ${line}`);
}

if (errors.length > 0) {
  console.error('\nErrors found:');
  for (const err of errors) {
    console.error(`  ✗ ${err}`);
  }
  process.exit(1);
}

console.log('\nAll sanity checks passed.\n');
