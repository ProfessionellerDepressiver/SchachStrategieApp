import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Baut automatisch die vollständige Offline-Precache-Liste aller generierten dist/-Dateien in dist/sw.js ein
function offlinePrecachePlugin() {
  return {
    name: 'offline-precache-sw',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const swPath = path.join(distDir, 'sw.js');
      if (!fs.existsSync(swPath)) return;

      const assets = new Set(['/', '/index.html']);
      const walk = (dir) => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          const full = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            walk(full);
          } else {
            const rel = '/' + path.relative(distDir, full).replace(/\\/g, '/');
            if (rel !== '/sw.js' && !rel.endsWith('.map')) {
              assets.add(rel);
            }
          }
        }
      };
      walk(distDir);

      const version = `schachmaster-offline-${Date.now()}`;
      let swCode = fs.readFileSync(swPath, 'utf-8');
      swCode = swCode.replace("'schachmaster-offline-dev'", JSON.stringify(version));
      swCode = swCode.replace("['/', '/index.html']", JSON.stringify(Array.from(assets)));
      fs.writeFileSync(swPath, swCode, 'utf-8');
      console.log(`[offline-precache] ${assets.size} Dateien in dist/sw.js registriert (${version}).`);
    }
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), offlinePrecachePlugin()],
  build: {
    sourcemap: false,
    target: 'es2020'
  }
});
