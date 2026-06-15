(async () => {
  const folders = ['gallery', 'sliders', 'projects'];
  for (const f of folders) {
    const r = await fetch(`http://localhost:3001/api/cloudinary/${f}`);
    const d = await r.json();
    console.log(`${f}: ${d.images?.length || 0} images`);
    if (d.error) console.log(`  Error: ${d.error}`);
  }
})();
