import nodeResolve from '@rollup/plugin-node-resolve';
import typescript from '@rollup/plugin-typescript';
import terser from '@rollup/plugin-terser';
import serve from 'rollup-plugin-serve';

const dev = process.env.ROLLUP_WATCH;

export default {
  input: 'src/mai-ha-time-picker.ts',
  output: {
    file: 'dist/mai-ha-time-picker.js',
    format: 'es',
    sourcemap: false,
  },
  plugins: [
    typescript({ include: ['src/**/*.ts'], noEmit: false, outDir: 'dist', rootDir: '.' }),
    nodeResolve(),
    !dev && terser({ format: { comments: false } }),
    // `npm start` serves the repo root: open http://127.0.0.1:5100/dev/ for the playground,
    // or add http://127.0.0.1:5100/dist/mai-ha-time-picker.js as a resource in Home Assistant.
    dev &&
      serve({
        contentBase: ['.'],
        host: '127.0.0.1',
        port: 5100,
        headers: { 'Access-Control-Allow-Origin': '*' },
      }),
  ],
};
