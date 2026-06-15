import { NextRequest, NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function GET(req: NextRequest) {
  try {
    const diagnostics: any = {
      credentials: {
        cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "missing",
        api_key: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY ? "✓ set" : "✗ missing",
        api_secret: process.env.CLOUDINARY_API_SECRET ? "✓ set" : "✗ missing",
      },
    };

    // Get account usage
    const usage = await cloudinary.api.usage();
    diagnostics.account = {
      total_resources: usage.resources_count,
      storage_mb: Math.round(usage.bytes_used / 1024 / 1024),
    };

    // List all resources
    const allRes = await cloudinary.api.resources({ type: "upload", max_results: 100 });
    diagnostics.all_resources = {
      count: allRes.resources.length,
      samples: allRes.resources.slice(0, 10).map((r: any) => ({
        public_id: r.public_id,
        has_slash: r.public_id.includes("/") ? "yes (in folder)" : "no (root)",
      })),
    };

    // Extract unique folder prefixes from public_ids
    const folders = new Set<string>();
    allRes.resources.forEach((r: any) => {
      const parts = r.public_id.split("/");
      if (parts.length > 1) {
        folders.add(parts[0]); // First part is the folder
      }
    });
    
    diagnostics.detected_folders = Array.from(folders).sort();
    if (diagnostics.detected_folders.length === 0) {
      diagnostics.detected_folders_note = "No folder structure found - all images are in root";
    }

    // Check specific folders
    diagnostics.folder_check = {};
    const foldersToCheck = ["primeedge", "primeedge/gallery", "primeedge/sliders", "primeedge/projects", "gallery", "sliders", "projects"];
    for (const prefix of foldersToCheck) {
      const res = await cloudinary.api.resources({ type: "upload", prefix, max_results: 5 });
      if (res.resources.length > 0) {
        diagnostics.folder_check[prefix] = {
          count: res.resources.length,
          samples: res.resources.slice(0, 2).map((r: any) => r.public_id),
        };
      }
    }

    return NextResponse.json(diagnostics);
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.error?.message || err?.message || String(err) },
      { status: 500 }
    );
  }
}
