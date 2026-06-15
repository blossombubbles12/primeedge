export interface CloudinaryImage {
  public_id:    string;
  secure_url:   string;
  width:        number;
  height:       number;
  format:       string;
  display_name: string;
  alt:          string;
  caption:      string;
  tags:         string[];
  created_at:   string;
  featured:     boolean;
}

export function buildCloudinaryUrl(
  publicId: string,
  opts: { w?: number; h?: number; q?: number; crop?: string } = {}
): string {
  const { w = 1200, q = 85, crop = "fill" } = opts;
  const t = [`f_auto`, `q_${q}`, `w_${w}`, `c_${crop}`];
  if (opts.h) t.push(`h_${opts.h}`);
  const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  return `https://res.cloudinary.com/${cloud}/image/upload/${t.join(",")}/${publicId}`;
}
