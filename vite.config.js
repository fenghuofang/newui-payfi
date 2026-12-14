
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vitePluginRequireTransform from 'vite-plugin-require-transform'
import { NodeGlobalsPolyfillPlugin } from '@esbuild-plugins/node-globals-polyfill'
import { NodeModulesPolyfillPlugin } from '@esbuild-plugins/node-modules-polyfill'
import rollupNodePolyFill from 'rollup-plugin-node-polyfills'
import path from 'path';
import vueJsx from '@vitejs/plugin-vue-jsx';
// import vueDevTools from 'vite-plugin-vue-devtools';
import UnoCSS from 'unocss/vite';
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd())
    const processEnvValues = {
        'process.env': Object.entries(env).reduce((prev, [key, val]) => {
            prev[key] = val
            return prev
        }, {})
    }

    return {
        plugins: [
            vue(),
            vueJsx(),
            // vueDevTools(),
            UnoCSS(),
            createSvgIconsPlugin({
              // eslint-disable-next-line no-undef
              iconDirs: [path.resolve(process.cwd(), 'src/assets/icons')],
              symbolId: 'icon-[dir]-[name]',
            }),
            vitePluginRequireTransform({
                fileRegex: /.ts$|.vue$/
            }),
        ],
        base: './',
        define: { ...processEnvValues },
        resolve: {
            alias: {
              '@': path.resolve(__dirname, './src'),
              buffer: 'buffer', // ���Ӷ� buffer �ı���֧��
            },
          },
          
        optimizeDeps: {
            esbuildOptions: {
                define: { global: 'globalThis' },
                plugins: [
                    NodeGlobalsPolyfillPlugin({
                        process: true,
                        buffer: true
                    }),
                    NodeModulesPolyfillPlugin()
                ]
            }
        },
          server: {
            open: true,
            host: true,
            port: 9001,
            proxy: {
            '/api': {
                target: 'https://ic0.app/',
                changeOrigin: true,
              }
            }
          },
        build: {
            minify: false,
            rollupOptions: {
                plugins: [
                    rollupNodePolyFill()
                ]
            }
        }
    }
})