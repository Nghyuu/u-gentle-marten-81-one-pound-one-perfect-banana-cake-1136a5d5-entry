import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The recipe lives in this file, resolved relative to this module's own URL,
// never from the process working directory.
const moduleDir = new URL(".", import.meta.url).pathname;

const recipe = `ONE POUND BANANA CAKE
Tender crumb, golden crust, rich banana aroma.

Ingredients (each 1 lb / 454 g): plain flour; soft butter; caster sugar; eggs (8-9 large); very ripe bananas, mashed (3-4).

1. Heat oven to 175°C (350°F). Grease and line a 23 cm round tin.
2. Cream butter and sugar 3-4 min until pale and fluffy.
3. Beat in eggs one at a time.
4. Fold in flour, then the mashed banana, just until combined.
5. Bake on the centre rack 60-70 min, until a skewer comes out clean.
6. Cool 10 min in the tin, then turn out.

Variations: Walnut spice — fold in chopped walnuts and 2 tsp cinnamon, top with a butter-flour crumb. Chocolate swirl — swap 2 tbsp flour for cocoa, swirl it through, and scatter dark chocolate chips.

Tips: Moist crumb — stop mixing once the flour streaks vanish; overmixing toughens it. Even rise — keep the door shut for the first 45 min and bake on the centre rack. Banana flavour — use black-spotted bananas; darker peel means sweeter, stronger banana.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, recipe, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // Best effort: the file is already written.
}
