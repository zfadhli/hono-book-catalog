import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['./src/index.ts'],
  format: ['esm'],
  target: 'node',
  clean: true,
  dts: true,
  sourcemap: true,
})
