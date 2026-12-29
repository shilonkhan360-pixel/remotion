# Motion Studio assets

Opt in only when requested. These are creative choices, not popularity rankings. All 24 normal-style families are installed here as unmodified Google Fonts TTF files. The two weights in fonts.json are inclusive endpoints. Equal values mean one static weight. Bengali coverage is verified for the two Noto Bengali families. Use catalog.json for heading/body pairings. Retain the matching license notices with redistributed assets.

## Remotion use

Import library.tsx and its JSON files from the video project. Copy just the selected TTFs into its public/motion-fonts directory, preserving filenames. No runtime network or additional packages are required beyond React and Remotion. Load once at the top of a composition. The loader waits for the selected faces before capture and cancels on error.

```tsx
import React from 'react';
import {family, loadFaces, Icon} from './library';

export const Sample = () => {
  React.useLayoutEffect(() => { void loadFaces(['inter']); }, []);
  return <div style={{color:'#154967',fontFamily:family('inter'),fontWeight:600}}>
    <Icon name="lucide-outline-brain" size={64} stroke={1.8}/> Learning
  </div>;
};
```

Search icons.json by tags or ID. Its 114 vectors are parsed SVG geometry with original viewBoxes and React attribute casing. The keys encode family, style and upstream filename stem. Lucide has 66 outlines, Phosphor has 12 designs in each of regular, fill and duotone, and Heroicons has 12 solid symbols. Sources, versions and licenses are in catalog.json. Lucide includes the Feather MIT notice.

Use one family per scene. Set color on the parent. Stroke applies to outlines only. For Phosphor duotone adjust tone from 0 to 1. Animate an outer wrapper with frame-driven transforms around its center. For a stroke reveal, animate pathLength, strokeDasharray and strokeDashoffset on outline paths only. Give meaningful symbols a label.

## Verification

Run `node motion-studio/assets/check.mjs` for local integrity and schema checks. With optional uharfbuzz installed, run `python motion-studio/assets/widths.py` for glyph and advance tests. To reproduce the contact sheet, put this folder's contents in an isolated Remotion project root with React and Remotion installed and run `bunx remotion still specimen.tsx AssetQC specimen.png`. Only this test composition loads every family.
