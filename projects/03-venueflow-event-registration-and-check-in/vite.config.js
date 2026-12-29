// vite.config.js
// Use: Tell Vite to transform React files, serve the app from the site root, and skip build source maps.
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    // The React plugin enables JSX and the development refresh behavior.
    plugins: [react()],

    // Vercel hosts this single-page app at the root of its project domain.
    base: "/",

    build: {
        // The deployed demo does not need public source-map files.
        sourcemap: false,
    },
});
