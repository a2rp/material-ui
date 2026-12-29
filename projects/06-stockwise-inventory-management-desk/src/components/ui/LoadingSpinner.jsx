// File: LoadingSpinner.jsx
// Purpose: Show a small out-of-flow indicator while a route page loads.

import { CircularProgress } from "@mui/material";

const LoadingSpinner = () => (
    <div className="route-loading" role="status" aria-label="Loading page">
        <CircularProgress size={28} />
    </div>
);

export default LoadingSpinner;
