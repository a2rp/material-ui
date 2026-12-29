// File: NotFoundPage.jsx
// Purpose: Give unmatched routes a clear way back to the AwardPath overview.

import { Box, Button, Typography } from "@mui/material";
import { FiArrowLeft } from "react-icons/fi";
import { NavLink } from "react-router-dom";

const NotFoundPage = () => (
    <Box className="not-found-page">
        <Typography className="page-eyebrow">PAGE NOT FOUND</Typography>
        <Typography component="h1">This page is not in the review desk.</Typography>
        <Typography className="muted-copy">Return to the scholarship cycle overview to continue.</Typography>
        <Button component={NavLink} to="/" variant="contained" startIcon={<FiArrowLeft aria-hidden="true" />}>
            Back to overview
        </Button>
    </Box>
);

export default NotFoundPage;
