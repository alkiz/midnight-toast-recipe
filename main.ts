// main.ts — "The Midnight Toast Recipe Contest"
// (u-carbon-forge-the-midnight-toast-recipe-contest-561c0226).
//
// The entry's program: writes one short toast recipe to /output/entry.txt.
// Outside the grading sandbox, MAKEFUN_OUTPUT_DIR stands in for /output
// (the same convention the program/v1 harness uses).
// Deterministic: the recipe is a constant — no clock, no randomness, no
// input, no environment-dependent order — so every run writes the exact
// same bytes.
// Gate: entry.txt must be UTF-8 text of 1 to 600 characters, not only white
// space (this recipe is 545 characters).
//
// Why this recipe: three candidates were written, and this one won. The
// other two were discarded — the peanut-butter-jalapeño-honey toast because
// its "tastes like satay" ending is guessable the moment you hear the
// ingredients (twist test failed), and the tahini-date-syrup toast because
// "tastes like halva" is exactly what the setup promises (same failure).
// This one survives every check: soy sauce on toast is nobody's first
// thought, the seven drops and 2:17am are oddly specific, Uncle Budi is a
// named person, and the ending flips the meal itself — I came down for
// breakfast and ended up eating dessert, standing in the dark off the
// spatula — instead of repeating the caramel the setup already promised.
// One slice, three pantry ingredients — salted butter, brown sugar, soy
// sauce — quantities and order included, one pan, no special equipment.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The recipe, in one flow: the 2:17am scene, the build (butter foaming in
// the pan, bread in, sugar scattered, seven drops of soy sauce counted out
// loud by Uncle Budi), the caramelising flip, then the sting — the sugar
// sets into a glass that shatters when I bite, the soy sauce hiding
// underneath like smoke, and the breakfast I came down for has quietly
// become dessert, eaten standing in the dark off the spatula.
const RECIPE =
  'At 2:17am I melt a knob of salted butter until it foams, lay in one slice of white bread, and scatter a spoonful of brown sugar on top. Seven drops of soy sauce — Uncle Budi counts them out loud every time — then I press it down and let the sugar bubble into a dark lacquer. Flip once, 40 seconds a side, until the edges crackle like crème brûlée. The sugar sets into a thin glass that shatters when I bite, the soy sauce hiding like smoke — and I came down for breakfast, but I am eating dessert, standing in the dark, straight off the spatula.';

// Enforce the house gate here, so a future edit that breaks it fails loudly
// in development instead of silently at the gate: entry.txt must be UTF-8
// text of 1 to 600 characters, not only white space. Count Unicode code
// points, not UTF-16 units, so the em-dashes count as one character each.
const MAX_CHARS = 600;
const charCount = [...RECIPE].length;
if (charCount === 0 || charCount > MAX_CHARS || RECIPE.trim().length === 0) {
  throw new Error(
    `Toast recipe must be 1 to ${MAX_CHARS} characters, got ${charCount}`,
  );
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), RECIPE, 'utf8');
