import { v2 as cloudinary } from "cloudinary";
import type { CloudinaryImage } from "./cloudinary-client";

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure:     true,
});

type FolderKey = "sliders" | "gallery" | "projects";

export async function fetchFolderImages(folder: FolderKey): Promise<CloudinaryImage[]> {
  try {
    const result = await cloudinary.api.resources({
      type:         "upload",
      resource_type:"image",
      prefix:       `primeedge/${folder}`,
      max_results:  100,
      context:      true,
      tags:         true,
    });

    const resources: any[] = result.resources ?? [];
    console.log(`[cloudinary] "${folder}" → ${resources.length} images`);

    return resources
      .map((r): CloudinaryImage => {
        const filename = r.public_id.split("/").pop()?.replace(/[-_]/g, " ") ?? "";
        const ctx = r.context?.custom ?? {};
        return {
          public_id:    r.public_id,
          secure_url:   r.secure_url,
          width:        r.width  ?? 1600,
          height:       r.height ?? 900,
          format:       r.format ?? "jpg",
          display_name: ctx.caption || filename,
          alt:          ctx.alt || filename || "Prime Edge Interiors & Construction",
          caption:      ctx.caption || "",
          tags:         r.tags ?? [],
          created_at:   r.created_at ?? "",
          featured:     (r.tags ?? []).includes("featured"),
        };
      })
      .sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      });

  } catch (err: any) {
    console.error(`[cloudinary] "${folder}" error:`, err?.error?.message ?? err?.message ?? err);
    return [];
  }
}
