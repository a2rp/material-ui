// File: vite.config.js
// Purpose: Configure Vite's React support and production build settings.

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    // The React plugin handles JSX and React Fast Refresh during development.
    plugins: [react()],

    // Serve the app from the site root, including on the deployed site.
    base: "/",

    build: {
        // Keep the generated production files smaller by omitting source maps.
        sourcemap: false,
    },
});
