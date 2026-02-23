import { keycloakify } from "keycloakify/vite-plugin";
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";



// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), keycloakify({
    accountThemeImplementation: "none",
    themeName: "bookcourt-theme",
    themeVersion: "20260223"
  })],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src")
    }
  }
});