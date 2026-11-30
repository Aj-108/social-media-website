// Regenerates src/pages from the Stitch exports. WARNING: overwrites hand edits in those files.
import fs from 'node:fs';
import path from 'node:path';
import * as prettier from 'prettier';
import { ROOT, convert } from './convert-lib.mjs';
import { specs } from './specs.mjs';

const config = await prettier.resolveConfig(path.join(ROOT, 'src/main.tsx'));
let problems = 0;
for (const spec of specs) {
  const { files, warnings } = convert(spec);
  for (const { file, code } of files) {
    const target = path.join(ROOT, 'src', file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, await prettier.format(code, { ...config, filepath: target }));
  }
  warnings.forEach((w) => console.warn(`  ${spec.page}: ${w}`));
  problems += warnings.length;
  console.log(`${spec.page} -> ${files.map((f) => f.file).join(', ')}`);
}
console.log(`done, ${problems} warning(s)`);
