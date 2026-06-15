import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

async function diagnoseCloudinary() {
  try {
    console.log("🔍 Cloudinary Account Diagnostics\n");

    // Check credentials
    console.log("📋 Credentials:");
    console.log(`  Cloud Name: ${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}`);
    console.log(`  API Key: ${process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY ? "✓ Set" : "✗ Missing"}`);
    console.log(`  API Secret: ${process.env.CLOUDINARY_API_SECRET ? "✓ Set" : "✗ Missing"}`);

    // Get account info
    console.log("\n🏢 Account Info:");
    const usage = await cloudinary.api.usage();
    console.log(`  Total Resources: ${usage.resources_count}`);
    console.log(`  Storage Used: ${Math.round(usage.bytes_used / 1024 / 1024)} MB`);

    // List all resources
    console.log("\n📦 All Resources (no prefix filter):");
    const allResources = await cloudinary.api.resources({ max_results: 100 });
    console.log(`  Found ${allResources.resources.length} resources`);
    
    if (allResources.resources.length > 0) {
      console.log("\n  Sample Resources:");
      allResources.resources.slice(0, 5).forEach((r: any) => {
        console.log(`    - ${r.public_id} (${r.width}x${r.height})`);
      });
    }

    // Try each folder
    console.log("\n🗂️ By Folder Prefix:");
    const folders = ["primeedge/gallery", "primeedge/sliders", "primeedge/projects", "primeedge"];
    
    for (const prefix of folders) {
      const result = await cloudinary.api.resources({ prefix, max_results: 10 });
      console.log(`  ${prefix}: ${result.resources.length} images`);
      if (result.resources.length > 0) {
        result.resources.slice(0, 2).forEach((r: any) => {
          console.log(`    - ${r.public_id}`);
        });
      }
    }

  } catch (err: any) {
    console.error("❌ Error:", err?.error?.message || err?.message || err);
  }
}

diagnoseCloudinary();
