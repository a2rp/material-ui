/* vite.config.js - Enables the React plugin and uses root-relative routes for Vite builds. */
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [react()],

    base: "/",

    build: {
        sourcemap: false,
    },
});
