// File: NotFoundPage.jsx
// Purpose: Give visitors a clear way back when a requested route does not exist.

import { Button, Paper, Typography } from "@mui/material";
import { FiArrowLeft, FiMap } from "react-icons/fi";
import { NavLink } from "react-router-dom";

const NotFoundPage = () => (
    <Paper className="not-found content-panel" elevation={0}>
        <FiMap aria-hidden="true" />
        <Typography className="not-found__code">404</Typography>
        <Typography component="h1" variant="h4">
            This shelf is empty
        </Typography>
        <Typography color="text.secondary">
            That page is not part of the Shelfwise library desk.
        </Typography>
        <Button
            component={NavLink}
            to="/"
            startIcon={<FiArrowLeft />}
            data-title="Return to the overview"
        >
            Back to overview
        </Button>
    </Paper>
);

export default NotFoundPage;
