/* LoadingSpinner.jsx - Shows an out-of-flow spinner while a lazy route loads. */
import { Box, CircularProgress } from "@mui/material";

const LoadingSpinner = () => (
    <Box className="route-loading" role="status" aria-label="Loading page">
        <CircularProgress size={32} />
    </Box>
);

export default LoadingSpinner;
