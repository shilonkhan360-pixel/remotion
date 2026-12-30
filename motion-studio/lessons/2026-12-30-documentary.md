# 2026-12-30 · Explainer & Documentary
Source: documentary/index.tsx and documentary/provenance.json, separate entry based on 322946f3af. Six examples and 27 adaptations from nine pinned sources.
Technique: use local frame clocks for captions, absolute frames for continuous rank reveals and seeded Canvas depth effects. Keep examples independent of hosted services.
Failure and fix: the evidence label obscured a timestamp, the opening roller was between digits, and the twilight credit had low contrast. Moved the label, accelerated the count and darkened the credit area. Rechecked the stills.
Benchmark: clean-project DocPreview command including bundling, 67.853 s wall time on two CPU quota and 8 GiB RAM, Chromium. 720×1280 H.264, 720 frames at 30 fps, 24 s, 4,862,024 bytes, silent.
Verification: inspected 18 full-resolution stills and 18 encoded samples, FFmpeg full decode passed. Verified notices and font hashes. No full-length individual exports or formal accessibility audit.
Decision: retain the reviewed PRO entry as default. Use this collection for research, diagrams, quantitative comparisons and cue-driven narration layouts. No automatic voice generation.
Feedback: pending on these examples. No audience performance data.
Reuse: validated changed line durations and rejected overlapping timing. Re-timed all six demos for the sampler. Recheck text width and cue timing for new scripts.
