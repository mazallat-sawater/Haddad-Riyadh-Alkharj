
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
      name: "github-pages-spa-fallback",

      closeBundle() {
        if (mode === "production") {
          // Copy hosting configuration files
          try {
            copyFileSync("public/.htaccess", "dist/.htaccess");
            copyFileSync("public/web.config", "dist/web.config");
          } catch (err) {
            console.warn(
              "Could not copy hosting configuration files:",
              err
            );
          }

          // Create GitHub Pages fallback for React Router
          try {
            copyFileSync("dist/index.html", "dist/404.html");

            console.log(
              "GitHub Pages SPA fallback created successfully."
            );
          } catch (err) {
            console.error(
              "Could not create GitHub Pages 404.html:",
              err
            );

            throw err;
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
