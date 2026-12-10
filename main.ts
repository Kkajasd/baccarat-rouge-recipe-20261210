// Baccarat Rouge 540: Write the Home Recipe
// Entry program (Node 22, stdlib only): writes one short DIY inspired-by
// recipe, built from the scent's public notes, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Baccarat Rouge 540 at home \u2014 my inspired-by blend from its public notes, not the commercial formula.

You need (perfume suppliers, Etsy): saffron threads, jasmine absolute, amberwood, ambroxan (or ambergris tincture), fir balsam, cedarwood oil, sugar absolute, oakmoss absolute, perfumer\u2019s alcohol, a 10 ml amber bottle.

Concentrate: jasmine absolute 12 drops; saffron infusion 6 drops; amberwood 8 drops; ambroxan 10% 10 drops; fir balsam 5 drops; cedarwood 6 drops; sugar absolute 4 drops; oakmoss 10% 3 drops. Blend in this order: amberwood and ambroxan first, then balsam, cedar, oakmoss, with jasmine and saffron last so the top stays bright.

Dilute to 20% (1 part concentrate, 4 parts alcohol) for eau de parfum. Macerate 4 weeks somewhere cool and dark, shaking twice a week \u2014 the saffron-amber spine needs the full time to round off.

Wear: 2 sprays on warm skin (wrists, neck). Store upright, away from light and heat; use within a year. Patch-test first \u2014 oakmoss can irritate skin.`;

// The gate requires 1-1000 characters of non-whitespace UTF-8 text:
// fail loudly here instead of shipping an invalid entry.
const charCount = [...RECIPE].length;
if (charCount < 1 || charCount > 1000 || !/\S/.test(RECIPE)) {
  throw new Error(`entry length ${charCount} chars is outside the 1-1000 gate`);
}

// The grader mounts /output as a bind mount: create it if missing and
// never delete it. The output is a fixed string, so every run is
// byte-identical.
const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
