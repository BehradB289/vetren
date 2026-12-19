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
                .filter((file) => {
                  if (
                    !file.isFile() ||
                    file.name.startsWith('.') ||
                    /^readme(\.txt|\.md)?$/i.test(file.name)
                  ) {
                    return false;
                  }
                  try {
                    const stat = fs.statSync(path.join(folderPath, file.name));
                    return stat.size >= 32;
                  } catch {
                    return true;
                  }
                })
                .map((file) => file.name);
              if (files.length > 0) {
                index[entry.name] = files;
              }
            }
          }
          return `export const PROJECT_MEDIA_INDEX = ${JSON.stringify(index)};`;
        },
      },
      // Serves & bundles single-threaded @ffmpeg/core WASM assets from same-origin
      // (/vetren/ffmpeg/*) so HEVC/H.265, 10-bit H.264, MKV, MOV, AVI, WMV, FLV, and
      // non-Web-Optimized HandBrake videos play in every browser (including GitHub Pages
      // without COOP/COEP headers or external CDN reliance).
      {
        name: 'ffmpeg-core-assets',
        configureServer(server) {
          const coreDir = path.resolve(
            __dirname,
            'node_modules/@ffmpeg/core/dist/esm',
          );
          server.middlewares.use((req, res, next) => {
            const urlPath = (req.url ?? '').split('?')[0];
            let targetFile: string | null = null;
            let contentType = 'application/octet-stream';
            if (urlPath.endsWith('/ffmpeg/ffmpeg-core.js')) {
              targetFile = path.join(coreDir, 'ffmpeg-core.js');
              contentType = 'application/javascript; charset=utf-8';
            } else if (urlPath.endsWith('/ffmpeg/ffmpeg-core.wasm')) {
              targetFile = path.join(coreDir, 'ffmpeg-core.wasm');
              contentType = 'application/wasm';
            }
            if (!targetFile || !fs.existsSync(targetFile)) {
              next();
              return;
            }
            res.setHeader('Content-Type', contentType);
            res.setHeader('Cache-Control', 'public, max-age=86400');
            fs.createReadStream(targetFile).pipe(res);
          });
        },
        closeBundle(error?: Error): void {
          if (error) return;
          const coreDir = path.resolve(
            __dirname,
            'node_modules/@ffmpeg/core/dist/esm',
          );
          const distFfmpegDir = path.resolve(__dirname, 'dist/ffmpeg');
          if (!fs.existsSync(coreDir)) return;
          fs.mkdirSync(distFfmpegDir, {recursive: true});
          for (const filename of ['ffmpeg-core.js', 'ffmpeg-core.wasm']) {
            const srcFile = path.join(coreDir, filename);
            if (fs.existsSync(srcFile)) {
              fs.copyFileSync(srcFile, path.join(distFfmpegDir, filename));
            }
          }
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
      exclude: ['@ffmpeg/ffmpeg', '@ffmpeg/core'],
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
