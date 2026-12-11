import { mkdirSync, writeFileSync } from 'node:fs';

const excuse =
  "I'm late because my cat sat on my clean shirt, then my backup shirt, and by the third shirt I realised this was a performance review.";

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', excuse);
