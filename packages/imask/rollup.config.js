import { babel } from '@rollup/plugin-babel';
import terser from '@rollup/plugin-terser';
import { nodeResolve } from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import multi from 'rollup-plugin-multi-input';
import { existsSync } from 'node:fs';
import path from 'node:path';


const input = ['src/**'];
const extensions = ['.js', '.ts'];

const commonPlugins = [
  {
    name: 'resolve-typescript-js-imports',
    resolveId (source, importer) {
      if (!importer || !source.startsWith('.') || !source.endsWith('.js')) return null;
      const candidate = path.resolve(path.dirname(importer), `${source.slice(0, -3)}.ts`);
      return existsSync(candidate) ? candidate : null;
    },
  },
  nodeResolve({ extensions }),
  commonjs(),
  babel({
    extensions,
    rootMode: 'upward',
    babelHelpers: 'runtime',
    include: input,
  }),
]; 

export default [
  ...[false, true].map(min => ({
    input: 'src/index.ts',
    output: {
      name: 'IMask',
      file: `dist/imask${min ? '.min' : ''}.js`,
      format: 'umd',
      sourcemap: true,
      exports: 'named',
    },
    plugins: [
      ...commonPlugins,
      min && terser(),
    ],
  })),
  {
    input,
    output: {
      format: 'esm',
      dir: 'esm',
    },
    external: [/@babel\/runtime/],
    plugins: [
      multi.default(), // https://github.com/alfredosalzillo/rollup-plugin-multi-input/issues/72
      ...commonPlugins,
    ]
  },
  {
    input: 'src/index.ts',
    output: {
      name: 'IMask',
      format: 'cjs',
      file: 'dist/imask.cjs',
      sourcemap: true,
      exports: 'named',
    },
    plugins: commonPlugins,
  },
];
