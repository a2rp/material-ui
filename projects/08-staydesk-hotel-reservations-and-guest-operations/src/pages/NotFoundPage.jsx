// Gives an easy route back into the StayDesk workspace when a page address is unknown.
import { Button, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";

const NotFoundPage = () => (
    <div className="not-found-page">
        <span className="eyebrow">PAGE NOT FOUND</span>
        <Typography variant="h1" className="page-title">
            That page is not on today’s schedule.
        </Typography>
        <Typography className="page-description">
            Use the hotel workspace navigation to return to a StayDesk screen.
        </Typography>
        <Button component={NavLink} to="/" variant="contained" className="primary-button" data-title="Back to overview">
            Back to overview
        </Button>
    </div>
);

export default NotFoundPage;
