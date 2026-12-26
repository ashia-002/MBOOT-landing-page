import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { cpSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

function exposeFigureFolder() {
  const source = join(process.cwd(), 'figure');
  const destination = join(process.cwd(), 'public', 'figure');
  const copyFigures = () => {
    if (!existsSync(source)) return;
    mkdirSync(destination, { recursive: true });
    for (const entry of readdirSync(source, { withFileTypes: true })) {
      if (entry.isFile() && !entry.name.toLowerCase().endsWith('.md') && entry.name !== '.gitkeep') {
        cpSync(join(source, entry.name), join(destination, entry.name));
      }
    }
  };
  return {
    name: 'expose-project-figure-folder',
    configureServer() { copyFigures(); },
    buildStart() { copyFigures(); }
  };
}

export default defineConfig({
  plugins: [react(), exposeFigureFolder()],
  server: { port: 5173, proxy: { '/api': 'http://localhost:5000' } }
});
