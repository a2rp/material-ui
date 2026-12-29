// File: LoadingSpinner.jsx
// Purpose: Display an out-of-flow spinner while a route page is being loaded.

import { CircularProgress } from "@mui/material";

const LoadingSpinner = () => (
    <div className="loading-overlay" role="status" aria-label="Loading page">
        <CircularProgress size={28} />
    </div>
);

export default LoadingSpinner;
