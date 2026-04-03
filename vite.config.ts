import { keycloakify } from "keycloakify/vite-plugin";
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { buildEmailTheme } from "keycloakify-emails";



// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), keycloakify({
    accountThemeImplementation: "Single-Page",
    themeName: "bookcourt-theme",
    themeVersion: "20260223",
    postBuild: async (buildContext) => {
      await buildEmailTheme({
        templatesSrcDirPath: path.join(__dirname, "src/email/templates"),
        i18nSourceFile: path.join(__dirname, "src/email/i18n.ts"),
        locales: ["en", "zh-TW"],
        keycloakifyBuildDirPath: buildContext.keycloakifyBuildDirPath,
        themeNames: [...buildContext.themeNames],
        cwd: __dirname,
      });
    },
  })],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src")
    }
  }
});