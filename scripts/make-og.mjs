// Crops a 1600x840 band of each real cover screenshot to 1200x630 for og:image.
// Run: npm run og. Output is committed under public/og/.
import sharp from 'sharp';

const jobs = {
  home: ['case1-cover', 160, 1600, 840], // own crop, so it differs from case 1's
  'ai-data-analyst': ['case1-cover', 60, 1600, 840],
  'cited-ai-tutor-rag': ['case3-cover', 0, 1600, 840],
  'document-ai-pipeline': ['case5-cover', 0, 1600, 840],
  'etsy-market-analyzer': ['etsy-cover', 60, 1600, 840],
};
for (const [name, [src, top, w, h]] of Object.entries(jobs)) {
  await sharp(`public/img/${src}.png`)
    .extract({ left: 0, top, width: w, height: h })
    .resize(1200, 630)
    .png({ compressionLevel: 9 })
    .toFile(`public/og/${name}.png`);
}
