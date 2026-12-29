# Motion Studio · PRO Collection 02

Eight original layouts for silent 1080 × 1920 video at 30 fps. The examples use fictional branding and illustrative data. No audio clips, private media, API keys or hosted assets are needed. These are creative options for short-form editing. Performance with a particular audience has not been tested.

## Run

Use Node 22.12+ or 24. From the folder with package.json run `npm ci` and `node pro02/test.mjs`. Start Studio with `node_modules/.bin/remotion studio pro02/index.tsx --public-dir=assets/public`. Choose an ID and edit its props. From motion-studio, use `npm run studio`, `npm run check` and `npm run preview`.

| Composition | Duration | Design | Edit |
|---|---:|---|---|
| HardCut | 6 s | Masked condensed type, rotating star and wipe | print.tsx · short uppercase words |
| Postcard | 11.5 s | Riviera paper collage, moving sailboat, stamp and halftone | print.tsx · cover lines and stamp |
| Prism | 9.5 s | Neon filaments coalescing into glass layers | depth.tsx · three concepts and descriptions |
| Divide | 9.2 s | Loose tasks regroup across a moving seam | print.tsx · card labels and outcome |
| NineLives | 8.4 s | Inked cat, moving arms, cookie chase and panel cuts | action.tsx · comic exclamations |
| Meridian | 11.5 s | Rotating watch with engraved dial, polished edges and moving reflection | depth.tsx · use a short dial name |
| SnapEdit | 9.1 s | Select, trim and replay an illustrated waveform | action.tsx · UI copy and accent |
| InFigures | 10 s | Numeric lead, six-point chart, percentage change | depth.tsx · replace sample values and source |

## Customize

Search pro02/manifest.json by tags or use. Keep IDs aligned with the component registry. Each row has three lines, detail phrases and scene durations in frames. Duration is calculated from their sum. Keep headings short, especially on the magazine and comic layouts. Review custom strings, contrast and the first and last frames before export. Change accent for each palette. Brand appears only where the design has a wordmark, stamp, engraving or sign-off. Other layouts deliberately have no default brand rail. Fixed UI details and illustration geometry live in the TSX files. Each drawing uses a 540 × 960 coordinate space at 2× export scale.

InFigures takes six positive monthly observations, January through June, and calculates rounded percentage change from the first value. Revise the month labels and story if using another period or a falling series. Chart source text is editable. The sound editor is a visual demonstration with no audio.

## Export

Run `node_modules/.bin/remotion render pro02/index.tsx Meridian out02/watch.mp4 --public-dir=assets/public --concurrency=2`. Replace Meridian with any ID. Append `--browser-executable=/usr/bin/chromium` on the test host.

Run `npm run preview` to verify the eight composition IDs, dimensions and durations and render three full-size PNGs per template to out02. Set CHROME_PATH to an installed Chromium executable if necessary. Repeated runs replace those PNGs.

The local loader waits for selected fonts. Keep the supplied SIL OFL notices with the Google Fonts files. assets/fonts.json lists sources and available weights. The microphone uses a Lucide outline. assets/catalog.json and assets/licenses contain icon sources and notices. All other illustrations are built from SVG geometry.
