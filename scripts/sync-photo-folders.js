#!/usr/bin/env node
'use strict';

/**
 * Folder-based photo library sync for the static Szklarska Poręba site.
 * Run on Cloudflare Pages before publishing:
 *   Build command: node scripts/sync-photo-folders.js
 *   Build output directory: .
 *
 * Room structure:
 *   assets/library/rooms/<room-slug>/cover.webp
 *   assets/library/rooms/<room-slug>/*.{jpg,jpeg,png,webp,avif}
 *   assets/library/rooms/<room-slug>/normalne/*.{...}
 *   assets/library/rooms/<room-slug>/closeup/*.{...}
 *
 * Images placed directly in the room folder (except cover) and in normalne/
 * appear in the standard gallery. Images inside closeup/ appear under a
 * separate “Detale i zbliżenia” gallery on room detail pages.
 * Empty folders never wipe existing JSON content.
 */
const fs = require('node:fs');
const path = require('node:path');

const ROOT = process.cwd();
const DATA = path.join(ROOT, 'data');
const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif']);
const ROOT_DIRS = {
  rooms: path.join(ROOT, 'assets', 'library', 'rooms'),
  property: path.join(ROOT, 'assets', 'library', 'property'),
  gallery: path.join(ROOT, 'assets', 'library', 'gallery'),
  plans: path.join(ROOT, 'assets', 'library', 'plans'),
  concepts: path.join(ROOT, 'assets', 'library', 'concepts')
};

function log(message) { console.log('[photo-folder-sync] ' + message); }
function readJson(file) {
  const filePath = path.join(DATA, file);
  if (!fs.existsSync(filePath)) throw new Error('Missing data file: ' + path.relative(ROOT, filePath));
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}
function writeJson(file, value) {
  const filePath = path.join(DATA, file);
  fs.writeFileSync(filePath, JSON.stringify(value, null, 2) + '\n', 'utf8');
}
function slugify(value) {
  let s = String(value || '').toLowerCase().replace(/ł/g, 'l');
  try { s = s.normalize('NFKD').replace(/[\u0300-\u036f]/g, ''); } catch (_) {}
  return s.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').replace(/-+/g, '-');
}
function naturalSort(a, b) {
  return path.basename(a).localeCompare(path.basename(b), 'pl', { numeric: true, sensitivity: 'base' });
}
function isImage(file) { return IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()); }
function isIgnoredName(name) { return !name || name.startsWith('.') || name.toLowerCase() === 'thumbs.db' || name.toLowerCase() === 'desktop.ini'; }
function walkImages(dir, recursive) {
  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) return [];
  let results = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name, 'pl', { numeric: true, sensitivity: 'base' }));
  for (const entry of entries) {
    if (isIgnoredName(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isFile() && isImage(entry.name)) results.push(full);
    else if (recursive && entry.isDirectory()) results = results.concat(walkImages(full, true));
  }
  return results.sort(naturalSort);
}
function publicUrl(filePath) {
  const relative = path.relative(ROOT, filePath).split(path.sep).map(part => encodeURIComponent(part)).join('/');
  return '/' + relative;
}
function diskPathFromPublicUrl(url) {
  if (!url || typeof url !== 'string' || /^(https?:|data:|blob:)/i.test(url)) return null;
  const raw = url.split(/[?#]/, 1)[0].replace(/^\/+/, '');
  let decoded;
  try { decoded = raw.split('/').map(part => decodeURIComponent(part)).join(path.sep); }
  catch (_) { decoded = raw.split('/').join(path.sep); }
  const full = path.resolve(ROOT, decoded);
  if (full !== ROOT && !full.startsWith(ROOT + path.sep)) return null;
  return full;
}
function publicUrlExists(url) {
  const p = diskPathFromPublicUrl(url);
  return Boolean(p && fs.existsSync(p) && fs.statSync(p).isFile());
}
function stem(file) { return path.basename(file, path.extname(file)); }
function isCoverFile(file, slug) {
  const base = stem(file).toLowerCase();
  return base === 'cover' || base === slug.toLowerCase() + '-cover' || base.endsWith('-cover');
}
function chooseCover(files, slug) {
  if (!files.length) return null;
  const priorities = ['.webp', '.avif', '.jpg', '.jpeg', '.png', '.gif'];
  const byStem = (wanted) => priorities.map(ext => files.find(file => stem(file).toLowerCase() === wanted + ext)).find(Boolean) || null;
  const exact = byStem('cover');
  if (exact) return exact;
  const slugCover = byStem(slug.toLowerCase() + '-cover');
  if (slugCover) return slugCover;
  for (const file of files) if (isCoverFile(file, slug)) return file;
  return null;
}
function generatedTitle(file) {
  return stem(file).replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim().replace(/\b\w/g, c => c.toLocaleUpperCase('pl-PL')) || 'Zdjęcie';
}
function uniqueByUrl(files) {
  const seen = new Set();
  return files.map(publicUrl).filter(url => { if (seen.has(url)) return false; seen.add(url); return true; });
}

function syncRooms() {
  const rooms = readJson('rooms.json');
  let changed = 0;

  for (const room of rooms) {
    const folderSlug = slugify(room.slug);
    const sourceSlugs = [folderSlug].concat(
      Array.isArray(room.additional_photo_folders) ? room.additional_photo_folders.map(slugify) : []
    );
    const sourceDirs = sourceSlugs
      .map(slug => path.join(ROOT_DIRS.rooms, slug))
      .filter(dir => fs.existsSync(dir) && fs.statSync(dir).isDirectory());

    const directFiles = sourceDirs.flatMap(dir => walkImages(dir, false));
    const normalFiles = sourceDirs.flatMap(dir => walkImages(path.join(dir, 'normalne'), true));
    const closeupFiles = sourceDirs.flatMap(dir => walkImages(path.join(dir, 'closeup'), true));
    const allRoomFiles = [...directFiles, ...normalFiles, ...closeupFiles].sort(naturalSort);

    // If every source folder was removed or is empty, hide the room and clear
    // stale URLs so a deleted image can never remain as a broken tile.
    const isMainGalleryUrl = url =>
      typeof url === 'string' &&
      url.startsWith('/assets/library/gallery/') &&
      publicUrlExists(url);
    const preservedCover = isMainGalleryUrl(room.cover) ? room.cover : '';
    const preservedGallery = (Array.isArray(room.gallery) ? room.gallery : []).filter(isMainGalleryUrl);
    const preservedCloseups = (Array.isArray(room.closeup_gallery) ? room.closeup_gallery : []).filter(isMainGalleryUrl);

    if (!allRoomFiles.length && !preservedCover && !preservedGallery.length && !preservedCloseups.length) {
      if (room.visible !== false) room._photo_folder_missing_hidden = true;
      room.visible = false;
      room.cover = '';
      room.gallery = [];
      room.closeup_gallery = [];
      changed++;
      log('room ' + room.slug + ': hidden (no photos found).');
      continue;
    }

    // Restore visibility only when this script previously hid the room because
    // its source folder was empty. Explicitly hidden rooms stay hidden.
    if (room._photo_folder_missing_hidden) {
      room.visible = true;
      delete room._photo_folder_missing_hidden;
    }

    // Prefer the cover in the room's own folder. Additional folders contribute
    // gallery images, not the primary cover of the combined room.
    const primaryDir = path.join(ROOT_DIRS.rooms, folderSlug);
    const primaryDirect = walkImages(primaryDir, false);
    const explicitCover = chooseCover(primaryDirect, folderSlug);
    let coverFile = explicitCover;
    if (!coverFile && !preservedCover && !publicUrlExists(room.cover)) {
      coverFile = [...directFiles, ...normalFiles, ...closeupFiles].sort(naturalSort)[0] || null;
    }
    room.cover = coverFile
      ? publicUrl(coverFile)
      : (preservedCover || (publicUrlExists(room.cover) ? room.cover : ''));

    const currentCoverUrl = room.cover || '';
    const normalCandidates = [...directFiles, ...normalFiles].sort(naturalSort);
    const normalUrls = uniqueByUrl(normalCandidates.filter(file => publicUrl(file) !== currentCoverUrl));
    room.gallery = [...new Set(normalUrls.concat(preservedGallery))]
      .filter(url => url !== currentCoverUrl);
    const closeupUrls = uniqueByUrl(closeupFiles.filter(file => publicUrl(file) !== currentCoverUrl));
    room.closeup_gallery = [...new Set(closeupUrls.concat(preservedCloseups))]
      .filter(url => url !== currentCoverUrl);
    changed++;
    log('room ' + room.slug + ': cover=' + (room.cover || '(none)') +
      ', normal=' + room.gallery.length + ', closeups=' + room.closeup_gallery.length +
      (sourceSlugs.length > 1 ? ', sources=' + sourceSlugs.join(',') : ''));
  }

  writeJson('rooms.json', rooms);
  log('rooms.json synchronized (' + changed + ' room records).');
}

function syncShowcasePhotos() {
  const file = path.join(DATA, 'showcase-photos.json');
  if (!fs.existsSync(file)) return;

  const showcase = readJson('showcase-photos.json');
  const rooms = readJson('rooms.json');

  if (showcase.property && Array.isArray(showcase.property.images)) {
    showcase.property.images = uniqueByUrl(
      showcase.property.images.filter(publicUrlExists).map(url => {
        const full = diskPathFromPublicUrl(url);
        return full ? full : null;
      }).filter(Boolean)
    );
  }

  const previousBySlug = new Map(
    (Array.isArray(showcase.rooms) ? showcase.rooms : [])
      .filter(room => room && room.slug)
      .map(room => [slugify(room.slug), room])
  );

  showcase.rooms = rooms
    .filter(room => room && room.visible !== false)
    .map(room => {
      const previous = previousBySlug.get(slugify(room.slug)) || {};
      const currentFiles = [
        room.cover,
        ...(Array.isArray(room.gallery) ? room.gallery : []),
        ...(Array.isArray(room.closeup_gallery) ? room.closeup_gallery : [])
      ].filter(publicUrlExists);

      const previousFiles = Array.isArray(previous.images) ? previous.images.filter(publicUrlExists) : [];
      const images = [];
      const seen = new Set();
      for (const image of [...previousFiles, ...currentFiles]) {
        if (!image || seen.has(image)) continue;
        seen.add(image);
        images.push(image);
      }

      return Object.assign({}, previous, {
        slug: room.slug,
        folder: slugify(room.slug),
        title: room.title || previous.title || room.slug,
        title_en: room.title_en || previous.title_en || room.title || room.slug,
        title_de: room.title_de || previous.title_de || room.title || room.slug,
        description: room.description || previous.description || '',
        description_en: room.description_en || previous.description_en || room.description || '',
        description_de: room.description_de || previous.description_de || room.description || '',
        images
      });
    })
    .filter(room => room.images.length > 0);

  writeJson('showcase-photos.json', showcase);
  const total = (showcase.property && showcase.property.images ? showcase.property.images.length : 0) +
    showcase.rooms.reduce((sum, room) => sum + room.images.length, 0);
  log('showcase-photos.json synchronized from rooms.json (' + total + ' existing photos).');
}

function syncPropertyGallery() {
  const utilityFiles = new Set(['cover.webp', 'geoportal-parcel-preview.webp', 'mapa-atrakcje-szlaki-kolej.webp']);
  const files = walkImages(ROOT_DIRS.property, false)
    .filter(file => !utilityFiles.has(path.basename(file).toLowerCase()));
  if (!files.length) { log('property gallery unchanged (no images found).'); return; }
  const current = readJson('property-gallery.json');
  const byImage = new Map(current.map(item => [item.image, item]));
  const next = files.map((file, i) => {
    const image = publicUrl(file);
    const existing = byImage.get(image);
    if (existing) return Object.assign({}, existing, { image, sort_order: i + 1, visible: existing.visible !== false });
    const title = generatedTitle(file);
    return { title, title_en: title, title_de: title, alt: title, image, sort_order: i + 1, visible: true };
  });
  writeJson('property-gallery.json', next);
  log('property-gallery.json synchronized (' + next.length + ' photos).');
}

function syncPropertyDetailGallery() {
  const normalFiles = walkImages(path.join(ROOT_DIRS.property, 'normalne'), true);
  let closeupFiles = walkImages(path.join(ROOT_DIRS.property, 'closeup'), true);
  const rootFiles = walkImages(ROOT_DIRS.property, false);
  const coverFile = chooseCover(rootFiles, 'property');

  if (!normalFiles.length && !closeupFiles.length && !coverFile) {
    log('property detail gallery unchanged (no images found).');
    return;
  }

  const current = readJson('property-detail-gallery.json');
  const previousItems = Array.isArray(current)
    ? current
    : [...(Array.isArray(current.normal) ? current.normal : []), ...(Array.isArray(current.closeup) ? current.closeup : [])];
  const existing = new Map(previousItems.filter(item => item && item.image).map(item => [item.image, item]));

  // The cover is displayed separately; avoid listing the same binary photo twice
  // when a copy of it was also placed in the closeup folder.
  if (coverFile) {
    const coverSize = fs.statSync(coverFile).size;
    const coverBuffer = fs.readFileSync(coverFile);
    closeupFiles = closeupFiles.filter(file => {
      if (fs.statSync(file).size !== coverSize) return true;
      return !fs.readFileSync(file).equals(coverBuffer);
    });
  }

  function mapFiles(files) {
    return files.map(file => {
      const image = publicUrl(file);
      const previous = existing.get(image);
      if (previous) return Object.assign({}, previous, { image, visible: previous.visible !== false });
      const title = generatedTitle(file);
      return { title, title_en: title, title_de: title, alt: title, image, visible: true };
    });
  }

  const previousCover = current && !Array.isArray(current) ? current.cover : null;
  const cover = coverFile ? publicUrl(coverFile) : (publicUrlExists(previousCover) ? previousCover : null);
  writeJson('property-detail-gallery.json', {
    cover,
    normal: mapFiles(normalFiles),
    closeup: mapFiles(closeupFiles)
  });
  log('property-detail-gallery.json synchronized (cover=' + (cover ? 'yes' : 'no') + ', normal=' + normalFiles.length + ', closeups=' + closeupFiles.length + ').');
}


function sortGalleryImages(files) {
  return files.slice().sort((a, b) => {
    const left = path.basename(a, path.extname(a));
    const right = path.basename(b, path.extname(b));
    const lm = /^(\d+)([a-z]*)$/i.exec(left);
    const rm = /^(\d+)([a-z]*)$/i.exec(right);
    if (lm && rm) {
      const numberDiff = Number(lm[1]) - Number(rm[1]);
      if (numberDiff) return numberDiff;
      const suffixDiff = lm[2].toLowerCase().localeCompare(rm[2].toLowerCase());
      if (suffixDiff) return suffixDiff;
    }
    return naturalSort(a, b);
  });
}

function syncMainGallery() {
  const files = sortGalleryImages(walkImages(ROOT_DIRS.gallery, false));
  if (!files.length) {
    log('main gallery unchanged (no numbered images found).');
    return;
  }
  const images = files.map(publicUrl);
  writeJson('gallery.json', { images });
  log('gallery.json synchronized (' + images.length + ' photos).');
}

function syncPlans() {
  const plans = readJson('floor-plans.json');
  let changed = 0;
  for (const plan of plans) {
    const dir = path.join(ROOT_DIRS.plans, slugify(plan.slug));
    const files = walkImages(dir, true);
    if (!files.length) continue;
    // A plan folder normally contains one file. If there are several, cover.webp
    // (or a *-cover file) is selected; otherwise the alphabetically first image wins.
    const candidate = chooseCover(walkImages(dir, false), slugify(plan.slug)) || files[0];
    plan.image = publicUrl(candidate);
    changed++;
    log('floor plan ' + plan.slug + ': ' + plan.image);
  }
  writeJson('floor-plans.json', plans);
  log('floor-plans.json synchronized (' + changed + ' plan folders with images).');
}

function syncConcepts() {
  const concepts = readJson('concepts.json');
  let changed = 0;
  for (const concept of concepts) {
    const slug = slugify(concept.slug);
    const dir = path.join(ROOT_DIRS.concepts, slug);
    if (!fs.existsSync(dir)) continue;
    const direct = walkImages(dir, false);
    const extra = walkImages(path.join(dir, 'gallery'), true);
    const all = [...direct, ...extra].sort(naturalSort);
    if (!all.length) continue;
    const coverFile = chooseCover(direct, slug);
    if (coverFile) concept.cover = publicUrl(coverFile);
    const currentCoverUrl = concept.cover || '';
    concept.gallery = uniqueByUrl(all.filter(file => publicUrl(file) !== currentCoverUrl));
    changed++;
    log('concept ' + concept.slug + ': cover=' + (concept.cover || '(none)') + ', gallery=' + concept.gallery.length);
  }
  writeJson('concepts.json', concepts);
  log('concepts.json synchronized (' + changed + ' concept folders with images).');
}

function syncEmbeddedHomepageData() {
  const datasets = [
    { id: 'gorna-showcase-photos-data', file: 'showcase-photos.json' },
    { id: 'gorna-main-gallery-data', file: 'gallery.json' },
    { id: 'gorna-floor-plans-data', file: 'floor-plans.json' }
  ];
  const pages = ['index.html', path.join('en', 'index.html'), path.join('de', 'index.html')];
  function upsert(html, id, value) {
    const json = JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
    const tag = '<script type="application/json" id="' + id + '">' + json + '</script>';
    const pattern = new RegExp('<script\\b[^>]*\\bid="' + id + '"[^>]*>[\\s\\S]*?<\\/script>', 'i');
    if (pattern.test(html)) return html.replace(pattern, tag);
    const bodyEnd = html.lastIndexOf('</body>');
    if (bodyEnd < 0) throw new Error('Cannot embed ' + id + ': missing </body> in homepage.');
    return html.slice(0, bodyEnd) + tag + '\\n' + html.slice(bodyEnd);
  }
  for (const page of pages) {
    if (!fs.existsSync(page)) continue;
    const original = fs.readFileSync(page, 'utf8');
    let next = original;
    for (const dataset of datasets) next = upsert(next, dataset.id, readJson(dataset.file));
    if (next !== original) { fs.writeFileSync(page, next, 'utf8'); log('embedded gallery data updated in ' + page); }
  }
}
function main() {
  for (const dir of Object.values(ROOT_DIRS)) fs.mkdirSync(dir, { recursive: true });
  syncRooms();
  syncShowcasePhotos();
  syncPropertyGallery();
  syncPropertyDetailGallery();
  syncMainGallery();
  syncPlans();
  syncConcepts();
  syncEmbeddedHomepageData();
  log('Done. Static files are ready to publish.');
}

try { main(); }
catch (error) { console.error('[photo-folder-sync] ERROR:', error && error.stack || error); process.exitCode = 1; }
