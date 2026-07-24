import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    vue(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'inline',
      devOptions: {
        enabled: true,
        suppressWarnings: true
      },
      manifest: {
        name: 'My App',
        short_name: 'App',
        theme_color: '#ffffff',
      }
    })
  ]
})