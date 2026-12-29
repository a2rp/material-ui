import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    // The React plugin enables JSX support and React fast refresh during development.
    plugins: [react()],

    // Serve from the domain root. Change this only if deployment uses a subfolder.
    base: "/",

    build: {
        // Avoid generating extra source map files for the production build.
        sourcemap: false,
    },
});
