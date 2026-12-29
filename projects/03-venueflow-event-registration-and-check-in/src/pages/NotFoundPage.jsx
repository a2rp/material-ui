// NotFoundPage.jsx
// Use: Help visitors return to VenueFlow when a route does not exist.
import { Box, Button, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";
import { FiArrowLeft, FiHelpCircle } from "react-icons/fi";

const NotFoundPage = () => (
    <Box className="not-found-page">
        <Box className="not-found-icon" aria-hidden="true"><FiHelpCircle /></Box>
        <Typography component="h1" variant="h4">This page is not here</Typography>
        <Typography color="text.secondary">The address may have changed. Return to the overview to continue.</Typography>
        <Button component={NavLink} to="/" data-title="Back to overview" variant="contained" startIcon={<FiArrowLeft aria-hidden="true" />} className="route-action-link">Back to overview</Button>
    </Box>
);

export default NotFoundPage;
