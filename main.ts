import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const recipe = 'Brown 15g butter until nutty, gently mix with 120g flour, 180ml milk, 1 egg and 2 tsp baking powder, rest 10 min, then spoon onto an oiled 180°C pan, flip when bubbles stay open and cook 1 min more.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), recipe, 'utf8');
