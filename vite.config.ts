import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // 相对路径：部署到 GitHub Pages 子路径（/<仓库名>/）时资源也能正常加载
  base: './',
  plugins: [react()],
});
