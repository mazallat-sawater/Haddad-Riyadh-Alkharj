
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { copyFileSync } from "fs";

export default defineConfig(({ mode }) => ({
  base: "/Haddad-Riyadh-Alkharj/",

  server: {
    host: true,
    port: 8080,
    open: true,
  },

  preview: {
    host: true,
    port: 4173,
    open: true,
  },

  plugins: [
    react(),
    {
      name: "copy-htaccess",
      closeBundle() {
        if (mode === "production") {
          try {
            copyFileSync("public/.htaccess", "dist/.htaccess");
            copyFileSync("public/web.config", "dist/web.config");
          } catch (err) {
            console.warn(
              "Could not copy .htaccess or web.config:",
              err
            );
          }
        }
      },
    },
  ],

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },

  build: {
    cssCodeSplit: true,
    minify: mode === "production" ? "esbuild" : false,
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": [
            "react",
            "react-dom",
            "react-router-dom",
          ],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
}));
