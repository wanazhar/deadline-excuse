import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const excuse = "I was about to hit send when my kid yelled, 'How many stamps for a cat?' Then I heard the mailbox shut.";

if (!excuse.trim() || /[\r\n\u2028\u2029]/u.test(excuse) || [...excuse].length > 120) {
  throw new Error('The excuse must be one nonblank line of at most 120 characters.');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), excuse, 'utf8');
