import { writeFileSync, mkdirSync } from "node:fs";
// The Product Photo Prompt Formula — one reusable AI image prompt formula for
// turning any small product into a studio-quality e-commerce photo: a fill-in
// template (every photographic decision a slot: lighting, background, camera
// angle, lens, style) plus one filled example on a matte sage ceramic mug.
// Gate 1-780 chars, under 120 words (competition.yaml). Judge: pairwise,
// GLM-5.3-flash; practical, specific, reusable wins over vague or one-off.
const entry = "TEMPLATE: Studio photo of [PRODUCT], [COLOUR + MATERIAL], centred on [SURFACE], against a [BACKGROUND] backdrop, lit by [LIGHT] from the [DIRECTION], shot [ANGLE] on a [LENS] lens at [APERTURE], [STYLE] finish, no text, no hands, 1:1. EXAMPLE: Studio photo of a matte sage ceramic mug, centred on pale oak, against a soft cream backdrop, lit by diffused window light from the left, shot at 45° on an 85mm lens at f/4, minimal Scandinavian finish, no text, no hands, 1:1.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry);
