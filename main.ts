import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const recipe = `Spiced Honey Banana Cake

One pound of everything, one perfect cake. Weigh 1 lb (454 g) each of self-raising flour, softened butter, caster sugar, beaten eggs and very ripe bananas, mashed. Add 2 tsp cinnamon, 1/2 tsp nutmeg and 1 tsp vanilla.

Heat the oven to 180°C (160°C fan). Grease and line a 23 cm round tin. Beat the butter and sugar for 3 minutes until pale, then add the eggs. Stir in the bananas, then sift in the flour and spices and fold until combined.

Bake for 55-60 minutes, until a skewer comes out clean. Cool in the tin for 10 minutes, then turn out and brush with 2 tbsp warmed honey for a sticky glaze.

VARIATIONS: 1) Fold in 100 g toasted walnuts and dark chocolate chips. 2) Scatter brown-sugar cinnamon crumble on top before baking.

TIPS: Moist crumb - use bananas that are nearly black. Even rise - beat the butter and sugar, then fold the flour in gently. Banana flavour - mash the bananas with a squeeze of lemon, and rest the batter 10 minutes.`;

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, recipe, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // file is already written; a chmod failure must not lose the output
}
