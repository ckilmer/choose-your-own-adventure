import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// IMPORTANT: This must match the GitHub repository name exactly.
// If you rename the repo, update this and regenerate the QR code.
export default defineConfig({
  plugins: [react()],
  base: '/choose-your-own-adventure/',
  build: {
    outDir: 'dist',
  },
});
