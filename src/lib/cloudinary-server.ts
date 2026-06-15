import { v2 as cloudinary } from "cloudinary";

// Server-only Cloudinary configuration
cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export interface CloudinaryImage {
  public_id: string;
  secure_url: string;
  width: number;
  height: number;
  format: string;
  display_name: string;
  alt: string;
  caption: string;
  tags: string[];
  created_at: string;
  featured: boolean;
}

export interface CloudinaryUploadResult {
  public_id: string;
  secure_url: string;
  resource_type: "image" | "video";
  format: string;
}

type FolderKey = "sliders" | "gallery" | "projects";

/**
 * Fetch images from a specific Cloudinary folder
 */
export async function fetchCloudinaryImages(
  folder: FolderKey
): Promise<CloudinaryImage[]> {
  try {
    console.log(`[cloudinary] Fetching from primeedge/${folder}...`);
    const result = await cloudinary.api.resources({
      type: "upload",
      resource_type: "image",
      prefix: `primeedge/${folder}`,
      max_results: 100,
      context: true,
      tags: true,
    });

    const resources: any[] = result.resources ?? [];
    console.log(`[cloudinary] ${folder}: ${resources.length} images found`);
    
    if (resources.length === 0) {
      console.log(`[cloudinary] No resources found. Total in account: ${result.total_count || 'unknown'}`);
    }

    return resources
      .map(
        (r): CloudinaryImage => {
          const filename =
            r.public_id.split("/").pop()?.replace(/[-_]/g, " ") ?? "";
          const ctx = r.context?.custom ?? {};
          return {
            public_id: r.public_id,
            secure_url: r.secure_url,
            width: r.width ?? 1600,
            height: r.height ?? 900,
            format: r.format ?? "jpg",
            display_name: ctx.caption || filename,
            alt: ctx.alt || filename || "Prime Edge Interiors",
            caption: ctx.caption || "",
            tags: r.tags ?? [],
            created_at: r.created_at ?? "",
            featured: (r.tags ?? []).includes("featured"),
          };
        }
      )
      .sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return (
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
      });
  } catch (err: any) {
    console.error(
      `[cloudinary] ${folder} error:`,
      err?.error?.message ?? err?.message ?? err
    );
    return [];
  }
}

/**
 * Generate a signed upload signature for client-side uploads
 */
export function generateUploadSignature(): {
  signature: string;
  timestamp: number;
  folder: string;
} {
  const timestamp = Math.round(new Date().getTime() / 1000);
  const folder = "primeedge";

  const signature = cloudinary.utils.api_sign_request(
    {
      timestamp,
      folder,
    },
    process.env.CLOUDINARY_API_SECRET!
  );

  return { signature, timestamp, folder };
}
