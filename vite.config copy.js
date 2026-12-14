
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';
import vueDevTools from 'vite-plugin-vue-devtools';
import UnoCSS from 'unocss/vite';
import createSvgIconsPlugin from 'vite-plugin-svg-icons';
import path from 'path';

// 添加 Buffer 的支持
export default defineConfig({
  plugins: [
    vue(),
    vueJsx(),
    vueDevTools(),
    UnoCSS(),
    createSvgIconsPlugin({
      // eslint-disable-next-line no-undef
      iconDirs: [path.resolve(process.cwd(), 'src/assets/icons')],
      symbolId: 'icon-[dir]-[name]',
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      buffer: 'buffer', // 添加对 buffer 的别名支持
    },
  },
  define: {
    global: {}, // 定义全局变量以支持类似 Node.js 的全局对象
  },
  server: {
    open: true,
    host: true,
    port: 9001,
  },
});