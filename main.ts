import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Brown-butter banana loaf: one pound each of flour, butter, sugar,
// eggs and very ripe bananas, written out as plain UTF-8 text.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const parts = [
  "Brown-Butter Banana Loaf",
  "One pound each: 454 g flour, 454 g butter, 454 g sugar, 454 g eggs, 454 g very ripe bananas. 2 tsp baking powder, 1 tsp bicarb, salt, vanilla.",
  "Brown butter to nutty-amber, 5 min; cool 10 min. Caramelise a sliced banana in butter and sugar, 3 min. Mash the rest.",
  "Whisk dry ingredients. Beat butter, sugar 3 min, add eggs one by one, then vanilla, banana. Fold flour in until just combined. Spoon into a lined 900 g loaf tin, top with slices. Bake at 170°C, 55-65 min; a skewer shows moist crumbs. Rest 15 min in the tin, then cool.",
  "Variations: (1) Salted-caramel pecan — top with 60 g pecans, salted caramel. (2) Coconut-lime — fold in 50 g coconut and lime zest, swap vanilla for lime juice.",
  "Tips: (1) Weigh the bananas: too many makes it soggy, too few dries it. (2) Tap the tin twice to pop air pockets; bake mid-oven for an even rise. (3) Roast bananas in their skins 15 min until they collapse — heat concentrates their sugars so the flavour comes through.",
];

const recipe = parts.join("\n\n");

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, recipe, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // File permissions are best effort; the text itself is what matters.
}
