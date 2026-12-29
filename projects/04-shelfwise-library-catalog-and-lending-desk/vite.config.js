// File: vite.config.js
// Purpose: Enable React support and build the app for its root-hosted Vercel deployment.

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [react()],

    base: "/",

    build: {
        sourcemap: false,
    },
});
