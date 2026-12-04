export type AssetGroup =
  | "photo"
  | "video"
  | "project"
  | "thumbnail"
  | "profile"
  | "document";

export type MediaType = "image" | "video" | "document";

export interface AssetItem {
  id: string;
  slug: string;
  filename: string;
  relativePath: string;
  src: string;
  group: AssetGroup;
  mediaType: MediaType;
  extension: string;
  title: string;
  category: string;
  description?: string;
  tags: string[];
  thumbnail?: string;
  width?: number;
  height?: number;
  aspectRatio?: number;
  featured?: boolean;
  year?: string;
  order?: number;
  sizeBytes: number;
  needsTranscodeHint?: boolean;
}

export interface AssetsManifest {
  generatedAt: string;
  stats: {
    total: number;
    photos: number;
    videos: number;
    projects: number;
    thumbnails: number;
    profile: number;
    documents: number;
  };
  photos: AssetItem[];
  videos: AssetItem[];
  projects: AssetItem[];
  thumbnails: AssetItem[];
  profile: AssetItem[];
  documents: AssetItem[];
  all: AssetItem[];
}

export interface AssetMetadataOverride {
  title?: string;
  category?: string;
  description?: string;
  tags?: string[];
  thumbnail?: string;
  featured?: boolean;
  year?: string;
  order?: number;
}

export interface CuratedProject {
  id: string;
  title: string;
  category: string;
  kind: "Automation" | "Education" | "Brand & Initiative" | "AI Agent" | "AI Web App" | "Machine Learning" | "Web Engineering";
  description: string;
  stack: string[];
  year?: string;
  featured?: boolean;
  accent: "royal" | "hyacinth";
  image?: string;
  link?: string;
}

export interface DisciplineItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  focus: string[];
}
