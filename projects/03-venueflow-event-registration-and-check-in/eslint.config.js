// eslint.config.js
// Use: Check JavaScript and JSX for common mistakes while ignoring generated build output.
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  // Vite creates dist during a production build, so lint only the source and setup files.
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    // Use the standard JavaScript rules plus React hook and refresh checks.
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
])
