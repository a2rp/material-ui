// LoadingSpinner.jsx
// Use: Show a spinner-only fallback while a lazy route is loading.
import { Box, CircularProgress } from "@mui/material";

const LoadingSpinner = () => (
    <Box className="loading-spinner" role="status" aria-label="Loading page">
        <CircularProgress size={32} />
    </Box>
);

export default LoadingSpinner;
