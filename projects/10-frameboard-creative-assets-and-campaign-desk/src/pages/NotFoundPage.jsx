// src/pages/NotFoundPage.jsx handles URLs that do not match a Frameboard route.
import { NavLink } from "react-router-dom";
import { Button, Paper, Typography } from "@mui/material";

const NotFoundPage = () => (
    <Paper className="not-found-card">
        <span className="eyebrow">Page not found</span>
        <Typography component="h1" variant="h1">
            We couldn’t find that view.
        </Typography>
        <Typography color="text.secondary">
            The page may have moved. Return to the Frameboard overview to keep exploring.
        </Typography>
        <Button component={NavLink} to="/" variant="contained">
            Go to overview
        </Button>
    </Paper>
);

export default NotFoundPage;
