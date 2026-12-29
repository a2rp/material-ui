// NotFoundPage.jsx: Offers a clear route back when a page address is unknown.
import { NavLink } from "react-router-dom";
import { Button, Paper, Typography } from "@mui/material";
import { FiArrowLeft } from "react-icons/fi";

const NotFoundPage = () => (
    <Paper className="not-found-card" variant="outlined">
        <span className="eyebrow">Page not found</span>
        <Typography component="h1" variant="h1">This workbench page is missing.</Typography>
        <Typography color="text.secondary">Return to the overview to choose a catalog or theme task.</Typography>
        <Button component={NavLink} to="/" variant="contained" startIcon={<FiArrowLeft />}>Back to overview</Button>
    </Paper>
);

export default NotFoundPage;
