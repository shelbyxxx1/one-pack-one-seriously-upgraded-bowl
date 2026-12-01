// Writes one upgraded instant-noodle recipe: miso-butter ramen.
// Saves the 995-character recipe text to entry.txt in the output directory.
// Uses MAKEFUN_OUTPUT_DIR when set; otherwise defaults to /output.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const recipe = `MISO-BUTTER RAMEN (1 pack)
Broth boost: packet + 1 tsp miso, 1 tsp soy, 1 tsp butter, 1/2 tsp sesame oil, 1/4 tsp sugar, 480 ml water. Protein: 80 g ground pork. Veg: 60 g corn, 40 g spinach, 2 spring onions. Egg: 1. Toppings: 1 tsp chili crisp, 1/2 sheet nori, 1 tsp sesame.
1) Boil egg 6.5 min; chill, peel, halve.
2) Medium-high heat: fry pork 3 min, edges crisp; add corn 1 min.
3) Add water, packet, soy, sugar; simmer 1 min. Noodles in; cook 2.5 min only.
4) Off heat: swirl in miso (never boil), butter, sesame oil; fold spinach in 20 sec.
5) Serve topped with pork, corn, egg, nori, chili crisp, spring onion, sesame.
Variations: A) Tom yum: miso becomes 1 tbsp tom yum paste, pork becomes 6 prawns; lime to finish. B) Creamy: stir in 2 tbsp milk + 10 g butter; cheese slice on top.
Tips: 1) Undercook noodles 30 sec: they finish in the broth, springy, never soggy. 2) Taste first: packet, miso, soy already stack salt. 3) End with 3 drops vinegar or lime: keeps the rich broth balanced.`;

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const entryFileName = 'entry.txt';

function writeEntry() {
  mkdirSync(outputDirectory, { recursive: true });
  writeFileSync(join(outputDirectory, entryFileName), recipe, 'utf8');
}

writeEntry();
