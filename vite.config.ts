import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: '/vetren/',
    plugins: [
      react(),
      tailwindcss(),
      // Auto-discovers real media files in public/projects/<slug>/ so students can drop
      // ANY video format/filename (.mp4, .m4v, .mkv, .webm, .mov, etc.), images, or slides
      // without rigid naming restrictions.
      {
        name: 'project-media-index',
        resolveId(id: string) {
          if (id === 'virtual:project-media-index') {
            return '\0virtual:project-media-index';
          }
          return null;
        },
        load(id: string) {
          if (id !== '\0virtual:project-media-index') return null;
          const projectsDir = path.resolve(__dirname, 'public/projects');
          const index: Record<string, string[]> = {};
          if (fs.existsSync(projectsDir)) {
            for (const entry of fs.readdirSync(projectsDir, {withFileTypes: true})) {
              if (!entry.isDirectory()) continue;
              const folderPath = path.join(projectsDir, entry.name);
              const files = fs
                .readdirSync(folderPath, {withFileTypes: true})
                .filter(
                  (file) =>
                    file.isFile() &&
                    !file.name.startsWith('.') &&
                    !/^readme(\.txt|\.md)?$/i.test(file.name),
                )
                .map((file) => file.name);
              if (files.length > 0) {
                index[entry.name] = files;
              }
            }
          }
          return `export const PROJECT_MEDIA_INDEX = ${JSON.stringify(index)};`;
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
      dedupe: ['react', 'react-dom'],
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'react/jsx-runtime', 'motion/react', 'lucide-react'],
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
