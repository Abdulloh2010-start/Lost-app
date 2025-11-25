import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { VitePWA } from 'vite-plugin-pwa';
import tailwindcss from '@tailwindcss/vite';

const manifest = {"theme_color":"#8936FF","background_color":"#2EC6FE","icons":[{"purpose":"maskable","sizes":"512x512","src":"favico.png","type":"image/png"},{"purpose":"any","sizes":"512x512","src":"favico.png","type":"image/png"}],"orientation":"any","display":"standalone","dir":"auto","lang":"ru","name":"Lost app","short_name":"Lost app","description":"In this app you can pind your lost things!"};

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      workbox: {
        globPatterns: ["**/*.{html,css,js,ico,png,svg}"],
      },
      manifest: manifest,
    })
  ],
});