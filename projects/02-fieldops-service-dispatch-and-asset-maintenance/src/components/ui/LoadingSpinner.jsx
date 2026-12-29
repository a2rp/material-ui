/* LoadingSpinner.jsx - Shows a quiet spinner while a lazy-loaded page is being prepared. */
import { Box, CircularProgress } from "@mui/material";

const LoadingSpinner = () => <Box className="page-spinner" role="status" aria-label="Loading page"><CircularProgress size={30} /></Box>;

export default LoadingSpinner;
