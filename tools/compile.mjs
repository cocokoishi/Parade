import { build } from 'esbuild';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const license = await readFile(new URL('../node_modules/three/LICENSE', import.meta.url),'utf8');
const {outputFiles:[output]} = await build({
  absWorkingDir: root, entryPoints: ['cinema/projector.js'], outfile:'src/theatre.js',
  bundle:true, format:'iife', globalName:'Theatre', minify:true, legalComments:'none',
  target:'es2022', banner:{js:'/*! Three.js r180\n'+license+'*/\nfunction createParade(){'},
  footer:{js:'return Theatre; }\nvar Theatre = createParade();'},logLevel:'info',write:false
});
// Preserve shader line numbers while stripping trailing blanks in GLSL strings.
await writeFile(output.path, output.text.replace(/[ \t]+$/gm,''));
