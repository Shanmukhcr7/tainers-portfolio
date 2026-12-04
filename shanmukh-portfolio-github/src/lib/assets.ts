import manifestData from "@/data/assets-manifest.json";
import type { AssetItem, AssetsManifest } from "@/types/portfolio";

const manifest = manifestData as AssetsManifest;

export function getAssetsManifest(): AssetsManifest {
  return manifest;
}

export function getPhotos(): AssetItem[] {
  const projectImages = (manifest.projects ?? []).filter(
    (item) => item.mediaType === "image"
  );
  return [...(manifest.photos ?? []), ...projectImages];
}

export function getVideos(): AssetItem[] {
  const projectVideos = (manifest.projects ?? []).filter(
    (item) => item.mediaType === "video"
  );
  return [...(manifest.videos ?? []), ...projectVideos];
}

export function getProjectAssets(): AssetItem[] {
  return manifest.projects ?? [];
}

export function getProfileImage(): AssetItem | undefined {
  return manifest.profile?.[0];
}

export function getFeaturedAssets(limit = 9): AssetItem[] {
  const combined: AssetItem[] = [
    ...(manifest.projects ?? []),
    ...(manifest.videos ?? []),
    ...(manifest.photos ?? []),
  ];

  const featured = combined.filter((item) => item.featured);
  const rest = combined.filter((item) => !item.featured);
  return [...featured, ...rest].slice(0, limit);
}

export function getUniqueCategories(items: AssetItem[], baseCategories: readonly string[] = []): string[] {
  const set = new Set<string>(baseCategories);
  for (const item of items) {
    if (item.category) set.add(item.category);
  }
  return Array.from(set);
}
