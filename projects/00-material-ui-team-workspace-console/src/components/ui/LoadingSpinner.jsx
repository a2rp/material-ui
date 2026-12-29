// LoadingSpinner.jsx: Shows an accessible spinner while a route is loading.
import { Box, CircularProgress } from "@mui/material";

const LoadingSpinner = ({ minHeight = 240 }) => (
    <Box sx={{ display: "grid", minHeight, placeItems: "center" }}>
        <CircularProgress aria-label="Loading" />
    </Box>
);

export default LoadingSpinner;
