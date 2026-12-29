/* NotFoundPage.jsx - Offers a clear route back when a CrewCircle page is unknown. */
import { Box, Button, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";

const NotFoundPage = () => (
    <Box className="not-found-page">
        <Typography className="page-eyebrow">PAGE NOT FOUND</Typography>
        <Typography component="h1" variant="h1">
            This page is not in the workspace.
        </Typography>
        <Typography color="text.secondary">
            Return to the overview to continue planning.
        </Typography>
        <Button component={NavLink} to="/" variant="contained">
            Back to overview
        </Button>
    </Box>
);

export default NotFoundPage;
