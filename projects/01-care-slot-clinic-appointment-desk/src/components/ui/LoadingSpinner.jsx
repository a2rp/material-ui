// LoadingSpinner.jsx - Shows the spinner-only fallback while a route page loads.
import { CircularProgress, Box } from "@mui/material";

function LoadingSpinner() {
    return <Box className="loading-screen" role="status" aria-label="Loading"><CircularProgress size={30} /></Box>;
}

export default LoadingSpinner;
