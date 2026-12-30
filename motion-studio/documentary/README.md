# Explainer & Documentary

A separate portrait entry with six original ten-second stories and one 24-second silent proof reel. The reviewed PRO collection keeps its own entry and defaults. No images, sound recordings or map tiles come from the source projects.

## Start

Use Node 22.12+ or 24 in the directory containing package.json. Run `npm ci`, `node documentary/test.mjs`, then `node_modules/.bin/remotion studio documentary/index.tsx --public-dir=assets/public`. The standalone ZIP also exposes npm run studio, check and preview.

| ID | Use | Main edits |
| --- | --- | --- |
| HarborFile | Fictional dock case, document zoom and schematic route | Titles, cues and accent. Edit the two times, difference and coastline together in stories.tsx. |
| DepthStudy | A projected 3D point ring and seeded dust in Canvas 2D | Headings, cues and particle color. PointCloud controls projection. |
| SeedLedger | Four seeds, golden-angle growth and a four-plot comparison | Four counts beginning with 4. Other counts range from 4 to 64. |
| EditOrder | Countdown with cumulative reveal and emphasis | Three items ordered from third to first. |
| NightPress | An original three-part quotation over layered twilight hills | Separate two short lines with a vertical bar. Credit appears on the last beat. |
| BriefDesk | Animated research dashboard with a cue-driven annotation | Titles, accent and timed phrases. Update sample figures and UI labels in stories.tsx. |

## Timing and reuse

Search manifest.json by tag. The default example phrases use evenly distributed placeholder times. For narration-first work supply three lines in Studio props, each with seconds and an ordered words array. Each word is an object like `{"w":"notes","start":0.5,"end":0.9}`. Use line-local seconds and at least two words per line. Start the first cue at zero for immediate captions. This release accepts timing data only and does not play audio. A line runs for ceil(seconds × 30) frames. Captions hold the completed phrase through gaps. Keep the second BriefDesk cue early enough to finish the annotation. The sampler retimes all beats to 40 frames.

Use provenance.json to find named exports, tested stories, local dependencies, revision links and license files. Import the relevant component and its shared base helpers. SVG coordinates use a 540 × 960 viewBox on a 1080 × 1920 frame. Load required faces through assets/library.tsx. Mount one story per shot, since gradient and pattern IDs are shared. Confirm the opening in 1.5 seconds, inspect the middle, end and cuts at phone size, and verify custom line lengths, chronology, source labels and contrast.

Run `node documentary/render.cjs` to produce 18 PNGs and the compressed DocPreview reel in out/documentary. Set CHROME_PATH when using local Chromium. Use VIDEO_ONLY=1 or STILLS_ONLY=1 for partial runs. Preview overwrites matching outputs. For one full-size movie run `node_modules/.bin/remotion render documentary/index.tsx HarborFile out/documentary/harbor.mp4 --public-dir=assets/public --concurrency=2`. Inspect the encoded result and decode with FFmpeg before delivery.

## Scope and licensing

The 27 entries count reusable visual components and timing functions, including supporting primitives. They are adaptations of selected logic, not complete upstream installations. The original scene compositions, fictional case, offline schematic coast, point projection, hills and demo copy were created here. No remote fonts, installers, upstream instructions, vendor engines, generated voices, app services, brand marks, example recordings or proprietary footage are included. The projection uses CPU-compatible Canvas without WebGL or Three.js. Preserve all files in licenses including the Apache NOTICE. Timing code is modified as stated in timing.mjs. Full upstream revision and license links are in provenance.json. Existing Remotion terms and the bundled fonts' OFL and icons' ISC/MIT notices remain separate. No audience performance claim is implied.
