// File: LoadingSpinner.jsx
// Purpose: Show a small out-of-flow spinner while a lazy route is loading.

import { CircularProgress } from "@mui/material";

const LoadingSpinner = () => (
    <div className="loading-spinner" role="status" aria-label="Loading page">
        <CircularProgress size={28} />
    </div>
);

export default LoadingSpinner;
