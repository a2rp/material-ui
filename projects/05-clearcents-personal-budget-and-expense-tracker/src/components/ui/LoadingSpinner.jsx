// File: LoadingSpinner.jsx
// Purpose: Show a spinner-only fallback while a page is being loaded.

import { CircularProgress } from "@mui/material";

const LoadingSpinner = () => (
    <div className="loading-spinner" role="status" aria-label="Loading page">
        <CircularProgress size={28} />
    </div>
);

export default LoadingSpinner;
