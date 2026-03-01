import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigfigPaths from 'vite-tsconfig-paths';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tsconfigfigPaths()],
});
