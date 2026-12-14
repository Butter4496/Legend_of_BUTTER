# Original environment art · 318

Original environment graphics generated for this fan game with OpenAI's image
generation tool and reviewed in the running game. No Nintendo sprite, tile,
map, screenshot or decompiled graphic was used as an image input. The reference
for the companion sheets was the original forest sheet made in this session.
The Minish Cap is a reference for visual craftsmanship, not an asset source.

Production PNGs remain byte-identical to their retained generated originals:

| Production | Retained original | Layout |
| --- | --- | --- |
| forest318.png | source/forest-first.png | 16 trees, shrubs and rocks |
| terrain318.png | source/material-second.png | 16 material source cells |
| architecture318.png | source/architecture-first.png | 4 facades and 8 furnishings |
| props318.png | source/props-first.png | 16 harvest, supply, chest and light sprites |
| regional318.png | source/regional-first.png | 16 ash, marsh, rock, machinery and library sprites |
| heritage318.png | source/heritage-first.png | Old human cottage: ivory gable and tied thatched roof |

Prompts are preserved beside each source. `material-first.png` is the first
draft; the second was edited with the image-generation tool to make the forms
crisper. No original PNG was manually painted, resized, recolored or cut into
another file after generation. Alpha/bounds/pivot inspection produced the
metadata in `worldtree-environment-data.js`. Actual architecture row bounds
are 0/384/704/1024, rather than the equal rows requested in the prompt.

The renderer samples material sources into a finite indexed palette and uses
whole source sprites with uniform scale and explicit ground/door pivots. This
runtime treatment, connected masonry, clipping and background lighting do not
change the original images. Original Butter/NPC/monster/boss artwork remains
unchanged. Existing regional mechanism art is retained where it communicates
a specific physical action or state.
The slate-roof cottage in the architecture draft is unused: the buried old
human house retains its story-specific ivory-and-thatch form through the
separate heritage sprite. It loads only for its cave, with an existing drawing
as the failure fallback.

Source dimensions and SHA-256 digests are in the atlas metadata and checked by
`test/worldtree-environment.test.js` against both production and retained files.
