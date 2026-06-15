import { getCloudinarySignature } from "@/app/actions";

export interface CloudinaryUploadResult {
  public_id: string;
  secure_url: string;
  resource_type: "image" | "video";
  format: string;
}

/**
 * Upload a file to Cloudinary using signed upload
 */
export async function uploadToCloudinary(
  file: File
): Promise<CloudinaryUploadResult> {
  try {
    // Get signature from server
    const { signature, timestamp, folder } = await getCloudinarySignature();

    const formData = new FormData();
    formData.append("file", file);
    formData.append("signature", signature);
    formData.append("timestamp", timestamp.toString());
    formData.append("folder", folder);
    formData.append("api_key", process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY!);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/auto/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Upload failed: ${error}`);
    }

    const result = await response.json();
    return {
      public_id: result.public_id,
      secure_url: result.secure_url,
      resource_type: result.resource_type || "image",
      format: result.format || "jpg",
    };
  } catch (error: any) {
    console.error("[uploadToCloudinary] Error:", error?.message || error);
    throw error;
  }
}
