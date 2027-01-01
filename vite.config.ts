import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'node:path'

export default defineConfig(({ mode, isPreview }) => {
  // Without it every button on the page would lead nowhere.
  if (!isPreview && !URL.canParse(loadEnv(mode, process.cwd()).VITE_APP_URL ?? '')) {
    throw new Error('Set VITE_APP_URL to the address of the application, such as https://app.example.com')
  }
  return {
    plugins: [vue()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
  }
})
