import fs from "node:fs";
import path from "node:path";
import type {
  AssetGroup,
  AssetItem,
  AssetMetadataOverride,
  AssetsManifest,
  MediaType,
} from "../src/types/portfolio";

const ROOT_DIR = process.cwd();
export const ASSETS_DIR = path.join(ROOT_DIR, "public", "assets");
const OUTPUT_PATH = path.join(ROOT_DIR, "src", "data", "assets-manifest.json");
const CENTRAL_META_PATH = path.join(ROOT_DIR, "src", "config", "assets-metadata.json");

const IMAGE_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".avif",
  ".gif",
  ".bmp",
  ".svg",
  ".tif",
  ".tiff",
]);

const VIDEO_EXTENSIONS = new Set([
  ".mp4",
  ".m4v",
  ".webm",
  ".mov",
  ".ogv",
  ".ogg",
  ".mkv",
  ".avi",
]);

const DOCUMENT_EXTENSIONS = new Set([".pdf"]);

const IGNORED_FILENAMES = new Set([
  ".gitkeep",
  ".ds_store",
  "thumbs.db",
  "desktop.ini",
]);

const FOLDER_TO_GROUP: Record<string, AssetGroup> = {
  photos: "photo",
  videos: "video",
  projects: "project",
  thumbnails: "thumbnail",
  profile: "profile",
  documents: "document",
};

const ACRONYMS = new Set([
  "ai",
  "vfx",
  "ugc",
  "ui",
  "ux",
  "3d",
  "ec",
  "api",
  "url",
  "lstm",
  "ml",
  "hd",
  "4k",
  "cgi",
]);

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function humanizeName(raw: string): string {
  const cleaned = raw
    .replace(/\.[^/.]+$/, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleaned) return "Untitled Asset";

  return cleaned
    .split(" ")
    .map((word) => {
      const lower = word.toLowerCase();
      if (ACRONYMS.has(lower)) return lower.toUpperCase();
      if (/^\d+[a-z]+$/i.test(word)) return word.toUpperCase();
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(" ");
}

function inferCategory(group: AssetGroup, subfolderParts: string[], filename: string): string {
  if (subfolderParts.length > 0) {
    const rawSub = subfolderParts[0];
    const normalized = rawSub.toLowerCase();
    const knownVideoFolders: Record<string, string> = {
      "ai-films": "AI Films",
      "ai-commercials": "AI Commercials",
      "ai-vfx": "AI VFX",
      "ai-character-videos": "AI Character Videos",
      "ai-ugc": "AI UGC",
      experiments: "Experiments",
      "educational-content": "Educational Content",
      education: "Educational Content",
    };
    if (knownVideoFolders[normalized]) return knownVideoFolders[normalized];
    return humanizeName(rawSub);
  }

  const lower = filename.toLowerCase();

  if (group === "video") {
    if (lower.includes("commercial") || lower.includes("ad-")) return "AI Commercials";
    if (lower.includes("vfx")) return "AI VFX";
    if (lower.includes("character")) return "AI Character Videos";
    if (lower.includes("ugc")) return "AI UGC";
    if (lower.includes("edu") || lower.includes("tutorial") || lower.includes("course")) {
      return "Educational Content";
    }
    if (lower.includes("film") || lower.includes("cinema") || lower.includes("short")) {
      return "AI Films";
    }
    return "Experiments";
  }

  if (group === "photo") {
    if (lower.includes("character")) return "AI Character Design";
    if (lower.includes("vfx")) return "AI VFX";
    if (lower.includes("concept") || lower.includes("futuristic")) return "Concept Art";
    if (lower.includes("portrait")) return "Portraits";
    if (lower.includes("still") || lower.includes("cinema")) return "Film Stills";
    return "Visual Creations";
  }

  if (group === "project") {
    if (lower.includes("ai")) return "AI & Creative Tech";
    if (lower.includes("web")) return "Web Development";
    return "Featured Work";
  }

  if (group === "profile") return "Profile";
  if (group === "thumbnail") return "Thumbnail";
  return "Documents";
}

function extractTags(title: string, category: string, subfolderParts: string[]): string[] {
  const tags = new Set<string>();
  tags.add(category);
  for (const part of subfolderParts) {
    tags.add(humanizeName(part));
  }
  for (const token of title.split(/\s+/)) {
    if (token.length >= 2 && ACRONYMS.has(token.toLowerCase())) {
      tags.add(token.toUpperCase());
    }
  }
  return Array.from(tags);
}

function readImageDimensions(
  filePath: string,
  ext: string
): { width: number; height: number } | undefined {
  try {
    const buffer = fs.readFileSync(filePath);

    if (ext === ".png" && buffer.length >= 24) {
      if (buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47) {
        const width = buffer.readUInt32BE(16);
        const height = buffer.readUInt32BE(20);
        if (width > 0 && height > 0) return { width, height };
      }
    }

    if ((ext === ".jpg" || ext === ".jpeg") && buffer.length >= 4) {
      let offset = 2;
      while (offset + 9 < buffer.length) {
        if (buffer[offset] !== 0xff) break;
        const marker = buffer[offset + 1];
        if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
          const height = buffer.readUInt16BE(offset + 5);
          const width = buffer.readUInt16BE(offset + 7);
          if (width > 0 && height > 0) return { width, height };
        }
        const segmentLength = buffer.readUInt16BE(offset + 2);
        if (segmentLength < 2) break;
        offset += 2 + segmentLength;
      }
    }

    if (
      ext === ".webp" &&
      buffer.length >= 30 &&
      buffer.toString("ascii", 0, 4) === "RIFF" &&
      buffer.toString("ascii", 8, 12) === "WEBP"
    ) {
      const chunk = buffer.toString("ascii", 12, 16);
      if (chunk === "VP8 " && buffer.length >= 30) {
        const width = buffer.readUInt16LE(26) & 0x3fff;
        const height = buffer.readUInt16LE(28) & 0x3fff;
        if (width > 0 && height > 0) return { width, height };
      }
      if (chunk === "VP8L" && buffer.length >= 25) {
        const b1 = buffer[21];
        const b2 = buffer[22];
        const b3 = buffer[23];
        const b4 = buffer[24];
        const width = 1 + (((b2 & 0x3f) << 8) | b1);
        const height = 1 + (((b4 & 0x0f) << 10) | (b3 << 2) | ((b2 & 0xc0) >> 6));
        if (width > 0 && height > 0) return { width, height };
      }
      if (chunk === "VP8X" && buffer.length >= 30) {
        const width = 1 + buffer.readUIntLE(24, 3);
        const height = 1 + buffer.readUIntLE(27, 3);
        if (width > 0 && height > 0) return { width, height };
      }
    }

    if (ext === ".avif" && buffer.length >= 24) {
      const idx = buffer.indexOf(Buffer.from("ispe"));
      if (idx !== -1 && idx + 16 <= buffer.length) {
        const width = buffer.readUInt32BE(idx + 8);
        const height = buffer.readUInt32BE(idx + 12);
        if (width > 0 && height > 0) return { width, height };
      }
    }
  } catch {
    return undefined;
  }
  return undefined;
}

function loadCentralMetadata(): Record<string, AssetMetadataOverride> {
  if (!fs.existsSync(CENTRAL_META_PATH)) return {};
  try {
    const raw = fs.readFileSync(CENTRAL_META_PATH, "utf-8");
    const parsed = JSON.parse(raw) as { overrides?: Record<string, AssetMetadataOverride> };
    return parsed.overrides ?? {};
  } catch {
    return {};
  }
}

function loadSidecarMetadata(filePath: string): AssetMetadataOverride {
  const candidates = [
    `${filePath}.json`,
    path.join(path.dirname(filePath), `${path.basename(filePath, path.extname(filePath))}.json`),
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      try {
        return JSON.parse(fs.readFileSync(candidate, "utf-8")) as AssetMetadataOverride;
      } catch {
        return {};
      }
    }
  }
  return {};
}

function walkDir(dirPath: string): string[] {
  if (!fs.existsSync(dirPath)) return [];
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  const results: string[] = [];

  for (const entry of entries) {
    if (entry.name.startsWith(".")) continue;
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkDir(fullPath));
    } else if (entry.isFile()) {
      results.push(fullPath);
    }
  }
  return results;
}

function resolveGroup(
  parts: string[],
  mediaType: MediaType
): { group: AssetGroup; subfolderParts: string[] } {
  const isDirectRootFile = parts.length === 1;
  const topFolder = parts[0]?.toLowerCase() ?? "";
  const folderGroup = !isDirectRootFile ? FOLDER_TO_GROUP[topFolder] : undefined;

  if (!folderGroup) {
    // File placed directly in public/assets/ or inside a custom folder name:
    // route automatically by media type so any uploaded file renders immediately.
    const defaultGroup: AssetGroup =
      mediaType === "video" ? "video" : mediaType === "document" ? "document" : "photo";
    const customSubfolders = isDirectRootFile ? [] : parts.slice(0, -1);
    return { group: defaultGroup, subfolderParts: customSubfolders };
  }

  // If user drops a video inside photos/, route it to video; if image inside videos/, route to photo.
  let resolvedGroup = folderGroup;
  if (folderGroup === "photo" && mediaType === "video") {
    resolvedGroup = "video";
  } else if (folderGroup === "video" && mediaType === "image") {
    resolvedGroup = "photo";
  }

  return { group: resolvedGroup, subfolderParts: parts.slice(1, -1) };
}

export function generateManifest(): AssetsManifest {
  const centralOverrides = loadCentralMetadata();
  const seenSrc = new Set<string>();
  const rawItems: AssetItem[] = [];

  if (!fs.existsSync(ASSETS_DIR)) {
    fs.mkdirSync(ASSETS_DIR, { recursive: true });
  }

  for (const folder of Object.keys(FOLDER_TO_GROUP)) {
    const folderPath = path.join(ASSETS_DIR, folder);
    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath, { recursive: true });
    }
  }

  const allFiles = walkDir(ASSETS_DIR);

  for (const filePath of allFiles) {
    const filename = path.basename(filePath);
    const lowerFilename = filename.toLowerCase();

    if (lowerFilename.startsWith(".") || IGNORED_FILENAMES.has(lowerFilename)) {
      continue;
    }

    const ext = path.extname(filename).toLowerCase();
    if (ext === ".json") continue;

    let mediaType: MediaType | null = null;
    if (IMAGE_EXTENSIONS.has(ext)) mediaType = "image";
    else if (VIDEO_EXTENSIONS.has(ext)) mediaType = "video";
    else if (DOCUMENT_EXTENSIONS.has(ext)) mediaType = "document";

    if (!mediaType) continue;

    const relativeFromAssets = path.relative(ASSETS_DIR, filePath).split(path.sep).join("/");
    const parts = relativeFromAssets.split("/");
    const { group, subfolderParts } = resolveGroup(parts, mediaType);

    const encodedPath = parts.map((segment) => encodeURIComponent(segment)).join("/");
    const src = `/assets/${encodedPath}`;
    if (seenSrc.has(src)) continue;
    seenSrc.add(src);

    const baseName = path.basename(filename, ext);
    const slug = toSlug(baseName);

    const sidecarMeta = loadSidecarMetadata(filePath);
    const centralMeta =
      centralOverrides[relativeFromAssets] ?? centralOverrides[filename] ?? {};
    const mergedMeta: AssetMetadataOverride = { ...centralMeta, ...sidecarMeta };

    const title = mergedMeta.title ?? humanizeName(filename);
    const category =
      mergedMeta.category ?? inferCategory(group, subfolderParts, filename);
    const tags =
      mergedMeta.tags && mergedMeta.tags.length > 0
        ? mergedMeta.tags
        : extractTags(title, category, subfolderParts);

    const stats = fs.statSync(filePath);
    const dimensions =
      mediaType === "image" ? readImageDimensions(filePath, ext) : undefined;
    const aspectRatio = dimensions
      ? Number((dimensions.width / dimensions.height).toFixed(4))
      : undefined;

    rawItems.push({
      id: `${group}-${toSlug(relativeFromAssets)}`,
      slug,
      filename,
      relativePath: relativeFromAssets,
      src,
      group,
      mediaType,
      extension: ext.replace(".", ""),
      title,
      category,
      description: mergedMeta.description,
      tags,
      thumbnail: mergedMeta.thumbnail,
      width: dimensions?.width,
      height: dimensions?.height,
      aspectRatio,
      featured: mergedMeta.featured,
      year: mergedMeta.year,
      order: mergedMeta.order,
      sizeBytes: stats.size,
      needsTranscodeHint:
        ext === ".mov" || ext === ".mkv" || ext === ".avi" ? true : undefined,
    });
  }

  const thumbnails = rawItems.filter((item) => item.group === "thumbnail");
  const thumbnailMap = new Map<string, string>();
  for (const thumb of thumbnails) {
    thumbnailMap.set(thumb.slug, thumb.src);
  }

  for (const item of rawItems) {
    if (!item.thumbnail && (item.group === "video" || item.group === "project")) {
      const matchedThumb = thumbnailMap.get(item.slug);
      if (matchedThumb) {
        item.thumbnail = matchedThumb;
      }
    }
  }

  const sortItems = (list: AssetItem[]) =>
    [...list].sort((a, b) => {
      const orderA = a.order ?? Number.MAX_SAFE_INTEGER;
      const orderB = b.order ?? Number.MAX_SAFE_INTEGER;
      if (orderA !== orderB) return orderA - orderB;
      return a.title.localeCompare(b.title);
    });

  const photos = sortItems(rawItems.filter((item) => item.group === "photo"));
  const videos = sortItems(rawItems.filter((item) => item.group === "video"));
  const projects = sortItems(rawItems.filter((item) => item.group === "project"));
  const profile = sortItems(rawItems.filter((item) => item.group === "profile"));
  const documents = sortItems(rawItems.filter((item) => item.group === "document"));
  const sortedAll = sortItems(rawItems);

  return {
    generatedAt: new Date().toISOString(),
    stats: {
      total: sortedAll.length,
      photos: photos.length,
      videos: videos.length,
      projects: projects.length,
      thumbnails: thumbnails.length,
      profile: profile.length,
      documents: documents.length,
    },
    photos,
    videos,
    projects,
    thumbnails: sortItems(thumbnails),
    profile,
    documents,
    all: sortedAll,
  };
}

export function writeManifest(): AssetsManifest {
  const manifest = generateManifest();
  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(manifest, null, 2) + "\n", "utf-8");

  console.log(
    `[generate-assets] Manifest updated -> ${path.relative(ROOT_DIR, OUTPUT_PATH)} ` +
      `(photos: ${manifest.stats.photos}, videos: ${manifest.stats.videos}, ` +
      `projects: ${manifest.stats.projects}, thumbnails: ${manifest.stats.thumbnails}, ` +
      `profile: ${manifest.stats.profile}, documents: ${manifest.stats.documents})`
  );
  return manifest;
}

if (require.main === module) {
  writeManifest();

  if (process.argv.includes("--watch")) {
    let timer: NodeJS.Timeout | null = null;
    console.log(`[generate-assets] Watching ${path.relative(ROOT_DIR, ASSETS_DIR)} for file changes...`);

    fs.watch(ASSETS_DIR, { recursive: true }, (_eventType, filename) => {
      if (filename && filename.endsWith(".json")) return;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        try {
          writeManifest();
        } catch (err) {
          console.error("[generate-assets] Watch error:", err);
        }
      }, 250);
    });
  }
}
