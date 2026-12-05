// Minifies the source CSS/JS into the two files index.html loads.
// Run `npm run build` after editing anything in css/ or js/, and commit the output.
import { transform } from 'esbuild';
import { readFile, writeFile } from 'node:fs/promises';

const bundles = [
    { out: 'css/site.min.css', loader: 'css', files: ['css/styles.css', 'css/animations.css'] },
    { out: 'js/site.min.js', loader: 'js', files: ['js/main.js', 'js/scroll-animations.js'] },
];

for (const { out, loader, files } of bundles) {
    const source = (await Promise.all(files.map((f) => readFile(f, 'utf8')))).join('\n');
    const { code } = await transform(source, { loader, minify: true, target: 'es2018' });
    await writeFile(out, code);
    console.log(`${out}: ${source.length} -> ${code.length} bytes`);
}