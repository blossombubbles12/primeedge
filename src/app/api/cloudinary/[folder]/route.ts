import { NextRequest, NextResponse } from "next/server";
import { fetchCloudinaryImages } from "@/lib/cloudinary-server";

type Folder = "sliders" | "gallery" | "projects";
const VALID: Folder[] = ["sliders", "gallery", "projects"];

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ folder: string }> }
) {
  try {
    const { folder } = await context.params;

    if (!VALID.includes(folder as Folder)) {
      return NextResponse.json(
        { error: "Invalid folder", images: [] },
        { status: 400 }
      );
    }

    const images = await fetchCloudinaryImages(folder as Folder);

    return NextResponse.json({ images }, {
      status: 200,
      headers: {
        "Cache-Control": "s-maxage=600, stale-while-revalidate=1200",
      },
    });
  } catch (err: any) {
    console.error(`[api/cloudinary] Error:`, err?.message || err);
    return NextResponse.json(
      { images: [], error: "Failed to fetch images" },
      { status: 200 }
    );
  }
}
