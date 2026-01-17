import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  minify: false,
  // This is the key for Cmd+Click to source
  treeshake: true,
  onSuccess: 'tsc --emitDeclarationOnly --declarationMap',
});
