"use client";

import { useState, useEffect } from "react";
import type { CloudinaryImage } from "./cloudinary-client";

interface State {
  images: CloudinaryImage[];
  loading: boolean;
  error: string | null;
}

/**
 * Client-side hook — fetches images from /api/cloudinary/[folder]
 * Falls back to provided fallback images if Cloudinary is unavailable
 */
export function useCloudinaryFolder(
  folder: "sliders" | "gallery" | "projects",
  fallback: { url: string; alt?: string }[] = []
): State {
  const [state, setState] = useState<State>({
    images: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;

    const fetchImages = async () => {
      try {
        const res = await fetch(`/api/cloudinary/${folder}`, {
          next: { revalidate: 600 },
        });
        const data = await res.json();

        if (cancelled) return;

        if (res.ok && data.images?.length > 0) {
          setState({ images: data.images, loading: false, error: null });
        } else {
          // Fall back to provided images
          setState({
            images: [],
            loading: false,
            error: data.error || null,
          });
        }
      } catch (err) {
        if (cancelled) return;
        console.warn(`[useCloudinaryFolder] ${folder}: ${err}`);
        setState({
          images: [],
          loading: false,
          error: String(err),
        });
      }
    };

    fetchImages();
    return () => {
      cancelled = true;
    };
  }, [folder]);

  // Map fallback URLs to CloudinaryImage shape
  const resolved: CloudinaryImage[] =
    state.images.length > 0
      ? state.images
      : fallback.map((f, i) => ({
          public_id: `fallback-${i}`,
          secure_url: f.url,
          width: 1600,
          height: 900,
          format: "jpg",
          display_name: f.alt ?? "",
          alt: f.alt ?? "Prime Edge Interiors",
          caption: "",
          tags: [],
          created_at: "",
          featured: false,
        }));

  return { ...state, images: resolved };
}
