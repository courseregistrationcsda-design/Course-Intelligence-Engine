export interface AssetManifestItem {
  assetName: string;
  purpose: string;
  recommendedDimensions: string;
  aspectRatio: string;
  visualDescription: string;
  artDirection: string;
  imageGenerationPrompt: string;
  status: "pending_creation" | "in_review" | "approved";
}

export interface AssetManifest {
  schemaType: "asset_manifest";
  schemaVersion: "1.0.0";
  sourceBlueprintId: string;
  sourceBlueprintVersion: string;
  generatedAt: string;
  assets: AssetManifestItem[];
}

export function buildAssetManifest(
  blueprintId: string,
  blueprintVersion: string,
  courseTitle: string
): AssetManifest {
  return {
    schemaType: "asset_manifest",
    schemaVersion: "1.0.0",
    sourceBlueprintId: blueprintId,
    sourceBlueprintVersion: blueprintVersion,
    generatedAt: new Date().toISOString(),
    assets: [
      {
        assetName: "scroll1-hero-visual",
        purpose: "Scroll 1 — Hero visual (Hook & Value Proposition)",
        recommendedDimensions: "1920x1080",
        aspectRatio: "16:9",
        visualDescription: `Primary editorial studio photograph for ${courseTitle}.`,
        artDirection: "High-contrast directional light, clean neutral backdrop, zero embedded text.",
        imageGenerationPrompt: `Editorial studio photograph representing ${courseTitle}, authentic creative workspace, natural light, clean neutral composition, no text overlays.`,
        status: "pending_creation",
      },
      {
        assetName: "scroll2-gallery-01",
        purpose: "Scroll 2 — Supporting learning/output card 1",
        recommendedDimensions: "1200x900",
        aspectRatio: "4:3",
        visualDescription: "Process exploration sketch or wireframe plate.",
        artDirection: "Overhead documentary framing.",
        imageGenerationPrompt: "Overhead creative studio desk showing structured concept sketches, clean natural daylight, no text.",
        status: "pending_creation",
      },
      {
        assetName: "scroll2-gallery-02",
        purpose: "Scroll 2 — Supporting learning/output card 2",
        recommendedDimensions: "1200x900",
        aspectRatio: "4:3",
        visualDescription: "Tools and software workflow close-up.",
        artDirection: "Focused shallow depth of field.",
        imageGenerationPrompt: "Close-up of digital artist hand working at a studio tablet, warm natural lighting, minimalist desk.",
        status: "pending_creation",
      },
      {
        assetName: "scroll2-gallery-03",
        purpose: "Scroll 2 — Supporting learning/output card 3",
        recommendedDimensions: "1200x900",
        aspectRatio: "4:3",
        visualDescription: "Representative course deliverable showcase.",
        artDirection: "Gallery-grade crisp presentation.",
        imageGenerationPrompt: "Minimalist studio display of a finished digital arts project, balanced lighting, clean neutral frame.",
        status: "pending_creation",
      },
      {
        assetName: "scroll2-gallery-04",
        purpose: "Scroll 2 — Supporting learning/output card 4",
        recommendedDimensions: "1200x900",
        aspectRatio: "4:3",
        visualDescription: "Collaborative critique / studio atmosphere.",
        artDirection: "Authentic editorial documentary.",
        imageGenerationPrompt: "Small creative studio critique session in natural daylight, warm authentic atmosphere, no text.",
        status: "pending_creation",
      },
    ],
  };
}
