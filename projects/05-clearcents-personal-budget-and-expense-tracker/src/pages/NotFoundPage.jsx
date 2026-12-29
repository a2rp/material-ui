// File: NotFoundPage.jsx
// Purpose: Explain that a requested route is unavailable and return to the overview.

import { Button, Paper, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";
import { FiArrowLeft, FiAlertCircle } from "react-icons/fi";

const NotFoundPage = () => (
    <Paper className="not-found content-panel" elevation={0}>
        <FiAlertCircle aria-hidden="true" />
        <Typography component="h1" variant="h4">That page is not here</Typography>
        <Typography className="section-subtitle">
            The address may have changed. Return to your overview to continue.
        </Typography>
        <Button
            className="route-button"
            component={NavLink}
            to="/"
            data-title="Back to overview"
            variant="contained"
            startIcon={<FiArrowLeft aria-hidden="true" />}
        >
            Back to overview
        </Button>
    </Paper>
);

export default NotFoundPage;
