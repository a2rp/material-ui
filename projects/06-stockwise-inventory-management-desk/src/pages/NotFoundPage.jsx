// File: NotFoundPage.jsx
// Purpose: Help visitors return to a valid Stockwise route after opening an unknown URL.

import { Button, Paper, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";
import { FiArrowLeft, FiPackage } from "react-icons/fi";

const NotFoundPage = () => (
    <Paper className="not-found-card">
        <span className="not-found-card__icon"><FiPackage aria-hidden="true" /></span>
        <Typography component="p" className="eyebrow">Page not found</Typography>
        <Typography component="h1">This inventory page is unavailable.</Typography>
        <Typography className="not-found-card__copy">
            The address may have changed. Return to the overview to continue.
        </Typography>
        <Button component={NavLink} to="/" startIcon={<FiArrowLeft />} variant="contained">
            Back to overview
        </Button>
    </Paper>
);

export default NotFoundPage;
